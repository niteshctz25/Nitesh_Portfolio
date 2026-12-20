import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, MapPin, Send, Instagram, Linkedin, Loader2, CheckCircle } from 'lucide-react';

const ContactModal = ({ isOpen, onClose, personalInfo }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');

    try {
      const response = await fetch('https://formsubmit.co/ajax/niteshsingh15151@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio Contact from ${formData.name}`
        })
      });

      if (!response.ok) throw new Error('Failed');

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => {
        setStatus('idle');
        onClose();
      }, 2500);
    } catch {
      setErrorMsg('Something went wrong. Opening email client instead...');
      setTimeout(() => {
        const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
        const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
        window.open(`mailto:${personalInfo.email}?subject=${subject}&body=${body}`, '_blank');
        setStatus('idle');
        setErrorMsg('');
        onClose();
      }, 1500);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-[#17181c]/55 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-4xl bg-white border border-[#1b1c20]/10 rounded-3xl overflow-hidden shadow-2xl"
            initial={{ scale: 0.94, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 24 }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close contact dialog"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#f3f4f5] hover:bg-[#1b1c20] text-[#1b1c20] hover:text-white flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid md:grid-cols-2">
              {/* Left: Contact Info */}
              <div className="p-8 md:p-10 bg-[#f3f4f5]">
                <p className="text-[#4d55ea] text-xs font-semibold tracking-widest uppercase mb-3">
                  Get in Touch
                </p>
                <h2 className="text-3xl font-medium tracking-tight text-[#1b1c20] mb-3">
                  Let&apos;s Connect &amp; Collaborate
                </h2>
                <p className="text-[#5f636b] text-sm leading-relaxed mb-8">
                  Whether you want to discuss testing, automation, AI-driven QA, or potential collaborations, I&apos;d love to hear from you.
                </p>

                <div className="w-12 h-[2px] bg-[#4d55ea] rounded mb-8" />

                <div className="flex items-center gap-4 mb-5">
                  <div className="w-10 h-10 rounded-full bg-[#4d55ea]/10 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#4d55ea]" />
                  </div>
                  <div>
                    <p className="text-[#5f636b] text-[11px] font-medium uppercase tracking-wider">Email</p>
                    <p className="text-[#1b1c20] text-sm font-medium">{personalInfo.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-8">
                  <div className="w-10 h-10 rounded-full bg-[#4d55ea]/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#4d55ea]" />
                  </div>
                  <div>
                    <p className="text-[#5f636b] text-[11px] font-medium uppercase tracking-wider">Location</p>
                    <p className="text-[#1b1c20] text-sm font-medium">Lucknow, India</p>
                  </div>
                </div>

                <p className="text-[#5f636b] text-[11px] font-medium uppercase tracking-wider mb-3">Follow Me</p>
                <div className="flex gap-2.5">
                  <a
                    href={personalInfo.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-10 h-10 rounded-full bg-white border border-[#1b1c20]/15 flex items-center justify-center text-[#1b1c20] hover:bg-[#4d55ea] hover:text-white hover:border-[#4d55ea] transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-10 h-10 rounded-full bg-white border border-[#1b1c20]/15 flex items-center justify-center text-[#1b1c20] hover:bg-[#4d55ea] hover:text-white hover:border-[#4d55ea] transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Right: Form */}
              <div className="p-8 md:p-10 bg-white">
                {status === 'success' ? (
                  <motion.div
                    className="flex flex-col items-center justify-center h-full text-center py-8"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                  >
                    <CheckCircle className="w-14 h-14 text-emerald-500 mb-4" />
                    <h3 className="text-xl font-semibold text-[#1b1c20] mb-2">Message Sent!</h3>
                    <p className="text-[#5f636b] text-sm">Thank you! I&apos;ll get back to you soon.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#5f636b] mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-[#f3f4f5] border border-[#1b1c20]/10 text-[#1b1c20] placeholder-[#8c9099] focus:bg-white focus:border-[#4d55ea] focus:ring-2 focus:ring-[#4d55ea]/15 outline-none transition-all text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#5f636b] mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-[#f3f4f5] border border-[#1b1c20]/10 text-[#1b1c20] placeholder-[#8c9099] focus:bg-white focus:border-[#4d55ea] focus:ring-2 focus:ring-[#4d55ea]/15 outline-none transition-all text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#5f636b] mb-2">
                        Message
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Share your thoughts, ideas, or just say hello..."
                        required
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl bg-[#f3f4f5] border border-[#1b1c20]/10 text-[#1b1c20] placeholder-[#8c9099] focus:bg-white focus:border-[#4d55ea] focus:ring-2 focus:ring-[#4d55ea]/15 outline-none transition-all text-sm resize-none"
                      />
                    </div>

                    {errorMsg && (
                      <p className="text-rose-600 text-sm">{errorMsg}</p>
                    )}

                    <motion.button
                      type="submit"
                      disabled={status === 'sending'}
                      className="w-full py-3.5 rounded-full bg-[#4d55ea] hover:bg-[#363dbd] text-white font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-60 shadow-[0_10px_24px_-8px_rgba(77,85,234,0.5)]"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {status === 'sending' ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </motion.button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;
