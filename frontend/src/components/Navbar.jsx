import { motion } from 'framer-motion';
import { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import ContactModal from './ContactModal';
import { personalInfo as mockPersonalInfo } from '../mock';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { name: 'About', id: 'about' },
    { name: 'Projects', id: 'projects' },
    { name: 'Technologies', id: 'technologies' },
    { name: 'Roadmap', id: 'roadmap' },
    { name: 'Certificates', id: 'certificates' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = useCallback((id) => {
    const doScroll = () => {
      const element = document.getElementById(id);
      if (element) {
        const offset = 76;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    };

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(doScroll, 120);
    } else {
      doScroll();
    }
    setIsMobileMenuOpen(false);
  }, [location.pathname, navigate]);

  const handleHomeClick = useCallback(() => {
    if (location.pathname !== '/') {
      navigate('/');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.pathname, navigate]);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(prev => !prev);
  }, []);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md border-b border-[#e2e8f0] shadow-[0_1px_12px_rgba(15,23,42,0.05)]'
            : 'bg-white/70 backdrop-blur-sm border-b border-transparent'
        }`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <motion.button
              onClick={handleHomeClick}
              className="flex items-center gap-2.5 group"
              whileHover={{ x: 2 }}
            >
              <span className="w-8 h-8 rounded-lg bg-[#2563eb] text-white text-xs font-bold flex items-center justify-center shadow-sm">
                NS
              </span>
              <span className="text-left leading-tight">
                <span className="block text-sm md:text-base font-semibold tracking-tight text-[#0f172a] group-hover:text-[#2563eb] transition-colors">
                  Nitesh Singh
                </span>
                <span className="hidden sm:block text-[10px] font-mono-tech uppercase tracking-wider text-[#64748b]">
                  QA &amp; AI Automation
                </span>
              </span>
            </motion.button>

            <div className="hidden md:flex items-center md:gap-4 lg:gap-7">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="group relative text-[13px] lg:text-sm font-medium text-[#334155] hover:text-[#2563eb] transition-colors py-1 whitespace-nowrap"
                >
                  {item.name}
                  <span className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#2563eb] scale-0 group-hover:scale-100 transition-transform duration-200" />
                </button>
              ))}
              <motion.button
                onClick={() => setIsContactOpen(true)}
                className="px-4 lg:px-5 py-2 lg:py-2.5 rounded-full bg-[#0f172a] text-white hover:bg-[#2563eb] transition-colors duration-250 text-[13px] lg:text-sm font-medium whitespace-nowrap shrink-0"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Contact
              </motion.button>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={() => setIsContactOpen(true)}
                className="px-3.5 py-1.5 rounded-full bg-[#2563eb] text-white text-xs font-medium"
              >
                Contact
              </button>
              <button
                className="text-[#0f172a] p-2 rounded-full hover:bg-[#0f172a]/5"
                onClick={toggleMobileMenu}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {isMobileMenuOpen && (
        <motion.div
          className="fixed inset-0 z-50 md:hidden bg-[#0f172a] text-white flex flex-col"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex items-center justify-between h-16 px-5 border-b border-white/10">
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#94a3b8]">
              Menu
            </span>
            <button
              onClick={toggleMobileMenu}
              aria-label="Close menu"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          <div className="flex flex-col items-start justify-center flex-1 px-8 space-y-5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-3xl font-semibold tracking-tight text-white hover:text-[#60a5fa] transition-colors py-1"
              >
                {item.name}
              </button>
            ))}
            <button
              onClick={() => { setIsMobileMenuOpen(false); setIsContactOpen(true); }}
              className="mt-4 w-full py-3.5 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-base font-semibold transition-colors"
            >
              Get in touch
            </button>
          </div>
        </motion.div>
      )}

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        personalInfo={mockPersonalInfo}
      />
    </>
  );
};

export default Navbar;
