from pydantic import BaseModel, EmailStr, Field, field_validator
from typing import List, Optional
from datetime import datetime, timezone
import re

_CONTROL_CHARS_RE = re.compile(r'[\r\n\x00]+')

# GitHub Project Models
class Project(BaseModel):
    id: int
    name: str
    description: Optional[str] = None
    techStack: List[str] = []
    github: str
    stars: int = 0
    language: Optional[str] = None

# Technology Model
class Technology(BaseModel):
    name: str
    category: str
    proficiency: Optional[int] = None

# Roadmap Event Model
class RoadmapEvent(BaseModel):
    year: str
    title: str
    description: str
    icon: str

# Certificate Model
class Certificate(BaseModel):
    id: int
    name: str
    issuer: str
    date: str
    link: str

# Personal Info Model
class PersonalInfo(BaseModel):
    name: str
    role: str
    experience: str
    bio: str
    email: str
    phone: str
    linkedin: str
    github: str
    instagram: str
    resumeLink: str
    profileImage: str

# Portfolio Data Response
class PortfolioData(BaseModel):
    personalInfo: PersonalInfo
    technologies: List[Technology]
    roadmapEvents: List[RoadmapEvent]
    certificates: List[Certificate]

# Contact Form Model with strict validation & header-injection sanitization
class ContactForm(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr = Field(..., max_length=254)
    message: str = Field(..., min_length=1, max_length=2000)
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    @field_validator('name', mode='before')
    @classmethod
    def sanitize_name(cls, value: str) -> str:
        if not isinstance(value, str):
            raise ValueError('Name must be a string')
        cleaned = _CONTROL_CHARS_RE.sub(' ', value).strip()
        if not cleaned:
            raise ValueError('Name cannot be empty')
        return cleaned

    @field_validator('message', mode='before')
    @classmethod
    def sanitize_message(cls, value: str) -> str:
        if not isinstance(value, str):
            raise ValueError('Message must be a string')
        cleaned = value.replace('\x00', '').strip()
        if not cleaned:
            raise ValueError('Message cannot be empty')
        return cleaned
