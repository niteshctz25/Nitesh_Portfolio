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
    { name: 'Skills', id: 'technologies' },
    { name: 'Roadmap', id: 'roadmap' },
    { name: 'Certificates', id: 'certificates' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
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
            ? 'bg-white/90 backdrop-blur-md border-b border-[#1b1c20]/10 shadow-[0_1px_12px_rgba(27,28,32,0.04)]'
            : 'bg-transparent'
        }`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <motion.button
              onClick={handleHomeClick}
              className="text-base md:text-lg font-medium tracking-tight text-[#1b1c20] hover:text-[#4d55ea] transition-colors flex items-center gap-1.5"
              whileHover={{ x: 2 }}
            >
              <span className="text-[#5f636b] font-normal">©</span>
              <span>Nitesh Singh</span>
            </motion.button>

            <div className="hidden md:flex items-center gap-7">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="group relative text-sm font-medium text-[#1b1c20]/80 hover:text-[#1b1c20] transition-colors py-1"
                >
                  {item.name}
                  <span className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#4d55ea] scale-0 group-hover:scale-100 transition-transform duration-200" />
                </button>
              ))}
              <motion.button
                onClick={() => setIsContactOpen(true)}
                className="px-5 py-2.5 rounded-full bg-[#1b1c20] text-white hover:bg-[#4d55ea] transition-colors duration-250 text-sm font-medium"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Contact
              </motion.button>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={() => setIsContactOpen(true)}
                className="px-3.5 py-1.5 rounded-full bg-[#1b1c20] text-white text-xs font-medium"
              >
                Contact
              </button>
              <button
                className="text-[#1b1c20] p-2 rounded-full hover:bg-[#1b1c20]/5"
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
          className="fixed inset-0 z-30 md:hidden bg-[#17181c] text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="flex flex-col items-start justify-center h-full px-10 space-y-6">
            <span className="text-xs uppercase tracking-widest text-[#92959c] pb-2 border-b border-white/15 w-full">
              Navigation
            </span>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-3xl font-medium tracking-tight text-white hover:text-[#7c83f5] transition-colors"
              >
                {item.name}
              </button>
            ))}
            <button
              onClick={() => { setIsMobileMenuOpen(false); setIsContactOpen(true); }}
              className="mt-4 px-7 py-3 rounded-full bg-[#4d55ea] text-white text-base font-medium"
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
