from fastapi import FastAPI, APIRouter, HTTPException, Header, Request
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from starlette.middleware.base import BaseHTTPMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import hmac
import time
import logging
import smtplib
from collections import defaultdict, deque
from contextlib import asynccontextmanager
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from pathlib import Path
from typing import List, Dict, Any, Optional
from datetime import datetime, timezone

# Import services
from services.github_service import GitHubService
from services.portfolio_service import PortfolioService
from models import Project, ContactForm

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Logging configuration
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Initialize services
github_service = GitHubService(username="niteshctz25")
portfolio_service = PortfolioService(db=db)

# Environment settings
IS_PRODUCTION = os.environ.get('ENV', 'production').lower() == 'production'
raw_cors = os.environ.get('CORS_ORIGINS', 'https://niteshctz25.github.io')
allowed_origins = [origin.strip() for origin in raw_cors.split(',') if origin.strip()]
# Never allow credentials with a wildcard origin
allow_credentials = '*' not in allowed_origins

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Initialize database on startup and close connection on shutdown."""
    logger.info("Starting Portfolio API...")
    try:
        await portfolio_service.seed_initial_data()
    except Exception as e:
        logger.error(f"Error during startup seeding: {e}")
    yield
    client.close()

# Create FastAPI app (disable interactive docs in production)
app = FastAPI(
    title="Nitesh Singh Portfolio API",
    docs_url=None if IS_PRODUCTION else "/docs",
    redoc_url=None if IS_PRODUCTION else "/redoc",
    openapi_url=None if IS_PRODUCTION else "/openapi.json",
    lifespan=lifespan,
)

# =============================================================================
# SECURITY HEADERS & RATE LIMITING MIDDLEWARE
# =============================================================================

class SecurityHeadersMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        response = await call_next(request)
        response.headers['X-Content-Type-Options'] = 'nosniff'
        response.headers['X-Frame-Options'] = 'DENY'
        response.headers['Referrer-Policy'] = 'strict-origin-when-cross-origin'
        response.headers['Permissions-Policy'] = 'camera=(), microphone=(), geolocation=()'
        response.headers['Strict-Transport-Security'] = 'max-age=31536000; includeSubDomains'
        response.headers['Content-Security-Policy'] = "default-src 'none'; frame-ancestors 'none'"
        response.headers['Cache-Control'] = 'no-store' if request.url.path.startswith('/api/contact') else response.headers.get('Cache-Control', 'public, max-age=60')
        return response


class RateLimitMiddleware(BaseHTTPMiddleware):
    """Simple per-IP sliding-window rate limiter (no external dependency)."""

    def __init__(self, app, window_seconds: int = 60):
        super().__init__(app)
        self.window_seconds = window_seconds
        self._hits: Dict[str, deque] = defaultdict(deque)

    def _limit_for(self, path: str, method: str) -> int:
        if method == 'POST' and path == '/api/contact':
            return 5
        if method == 'POST' and path == '/api/seed-data':
            return 3
        return 60

    def _client_ip(self, request: Request) -> str:
        trust_proxy = os.environ.get('TRUST_PROXY_HEADERS', 'false').lower() == 'true'
        if trust_proxy:
            forwarded = request.headers.get('x-forwarded-for')
            if forwarded:
                return forwarded.split(',')[0].strip()
        return request.client.host if request.client else 'unknown'

    async def dispatch(self, request: Request, call_next):
        if request.url.path.startswith('/api/'):
            ip = self._client_ip(request)
            limit = self._limit_for(request.url.path, request.method)
            bucket_key = f"{ip}:{request.method}:{request.url.path}"
            now = time.monotonic()
            bucket = self._hits[bucket_key]

            while bucket and now - bucket[0] > self.window_seconds:
                bucket.popleft()

            if len(bucket) >= limit:
                return JSONResponse(
                    status_code=429,
                    content={"detail": "Too many requests. Please try again later."},
                    headers={"Retry-After": str(self.window_seconds)},
                )
            bucket.append(now)

        return await call_next(request)


# =============================================================================
# API ENDPOINTS
# =============================================================================

api_router = APIRouter(prefix="/api")

@api_router.get("/")
async def root() -> Dict[str, str]:
    """Health check endpoint"""
    return {"message": "Portfolio API is running", "status": "active"}

@api_router.get("/projects", response_model=Dict[str, List[Project]])
async def get_projects() -> Dict[str, List[Dict[str, Any]]]:
    """Fetch real projects from GitHub with static fallback."""
    try:
        projects = github_service.fetch_repositories()
        if not projects:
            logger.warning("GitHub API returned no projects, using fallback")
            projects = _get_mock_projects()
        return {"projects": projects}
    except Exception as e:
        logger.error(f"Error fetching projects: {e}")
        return {"projects": _get_mock_projects()}

@api_router.get("/portfolio", response_model=Dict[str, Any])
async def get_portfolio() -> Dict[str, Any]:
    """Get all portfolio data (technologies, roadmap, certificates, personal info)."""
    try:
        data = await portfolio_service.get_portfolio_data()
        return data
    except Exception as e:
        logger.error(f"Error fetching portfolio data: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch portfolio data")

@api_router.post("/contact")
async def submit_contact(form: ContactForm) -> Dict[str, Any]:
    """Handle validated contact form submissions and send email notification."""
    try:
        submission = form.model_dump()
        # Always enforce server-side UTC timestamp
        submission["timestamp"] = datetime.now(timezone.utc)
        await db.contact_submissions.insert_one(submission)

        logger.info("Contact form submitted successfully")

        # Send email notification
        _send_email_notification(form)

        return {
            "success": True,
            "message": "Thank you for your message! I'll get back to you soon."
        }
    except Exception as e:
        logger.error(f"Error saving contact form: {e}")
        raise HTTPException(status_code=500, detail="Failed to submit form")

@api_router.post("/seed-data")
async def seed_database(
    x_admin_token: Optional[str] = Header(default=None, alias="X-Admin-Token")
) -> Dict[str, Any]:
    """Seed database with initial portfolio data (protected by X-Admin-Token)."""
    configured_token = os.environ.get('ADMIN_API_TOKEN')
    if not configured_token:
        raise HTTPException(
            status_code=503,
            detail="Admin seeding endpoint is disabled (ADMIN_API_TOKEN not configured)"
        )
    if not x_admin_token or not hmac.compare_digest(x_admin_token, configured_token):
        raise HTTPException(status_code=401, detail="Unauthorized")

    try:
        result = await portfolio_service.seed_initial_data()
        if result:
            return {"success": True, "message": "Database seeded successfully"}
        return {"success": False, "message": "Data already exists"}
    except Exception as e:
        logger.error(f"Error seeding database: {e}")
        raise HTTPException(status_code=500, detail="Failed to seed database")

# =============================================================================
# HELPER FUNCTIONS
# =============================================================================

def _send_email_notification(form: ContactForm):
    """Send email notification when someone submits the contact form."""
    try:
        smtp_email = os.environ.get('SMTP_EMAIL')
        smtp_password = os.environ.get('SMTP_PASSWORD')
        notify_email = os.environ.get('NOTIFY_EMAIL', 'niteshsingh15151@gmail.com')

        if not smtp_email or not smtp_password:
            logger.warning("SMTP credentials not configured, skipping email notification")
            return

        safe_name = form.name.replace('\r', ' ').replace('\n', ' ').strip()
        msg = MIMEMultipart()
        msg['From'] = smtp_email
        msg['To'] = notify_email
        msg['Subject'] = f"Portfolio Contact: {safe_name}"

        now_utc = datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M:%S')
        body = f"""
New contact form submission from your portfolio:

Name: {safe_name}
Email: {form.email}
Time: {now_utc} UTC

Message:
{form.message}

---
Reply directly to {form.email}
"""
        msg.attach(MIMEText(body, 'plain'))

        with smtplib.SMTP('smtp.gmail.com', 587, timeout=15) as server:
            server.starttls()
            server.login(smtp_email, smtp_password)
            server.send_message(msg)

        logger.info("Email notification sent successfully")
    except Exception as e:
        logger.error(f"Failed to send email notification: {e}")

def _get_mock_projects() -> List[Dict[str, Any]]:
    """Fallback mock projects if GitHub API fails."""
    return [
        {
            "id": 1,
            "name": "Driver_Feature",
            "description": "Check for null values, duplicate records, status of objects with row counts, and duplicate columns checker for data validation.",
            "techStack": ["Python", "Data Analysis"],
            "github": "https://github.com/niteshctz25/Driver_Feature/tree/master",
            "stars": 0,
            "language": "Python"
        },
        {
            "id": 2,
            "name": "Edura_Hub_4th-Sem-Project",
            "description": "E-learning website built as a 4th semester project with course management and learning features.",
            "techStack": ["HTML", "CSS", "JavaScript", "PHP"],
            "github": "https://github.com/niteshctz25/Edura_Hub_4th-Sem-Project",
            "stars": 1,
            "language": "HTML"
        },
        {
            "id": 3,
            "name": "Highway-Traffic-Game",
            "description": "Interactive highway traffic game with engaging gameplay and smooth controls.",
            "techStack": ["Python", "Pygame"],
            "github": "https://github.com/niteshctz25/Highway-Traffic-Game",
            "stars": 0,
            "language": "Python"
        },
        {
            "id": 4,
            "name": "Unit-Conversion",
            "description": "Simple and efficient unit conversion tool for various measurement units.",
            "techStack": ["JavaScript", "HTML", "CSS"],
            "github": "https://github.com/niteshctz25/Unit-Conversion",
            "stars": 2,
            "language": "JavaScript"
        }
    ]

# =============================================================================
# MIDDLEWARE & ROUTER SETUP
# =============================================================================

app.include_router(api_router)
app.add_middleware(SecurityHeadersMiddleware)
app.add_middleware(RateLimitMiddleware, window_seconds=60)
app.add_middleware(
    CORSMiddleware,
    allow_credentials=allow_credentials,
    allow_origins=allowed_origins,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "X-Admin-Token"],
)
