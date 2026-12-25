import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, MapPin, Send, Instagram, Linkedin, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

const ContactModal = ({ isOpen, onClose, personalInfo }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '', botcheck: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleClose = () => {
    setStatus('idle');
    setErrorMsg('');
    onClose();
  };

  const openMailClient = () => {
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.open(`mailto:${personalInfo.email}?subject=${subject}&body=${body}`, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.botcheck) {
      return;
    }
    setStatus('sending');
    setErrorMsg('');

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: 'c2005ba6-f8df-4b2a-8d82-5b120cd9bd77',
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Portfolio Contact from ${formData.name}`,
          from_name: 'Nitesh Portfolio',
          botcheck: ''
        })
      });

      clearTimeout(timeoutId);

      const data = await response.json().catch(() => ({}));
      const isSuccess =
        response.ok && (data.success === true || data.success === 'true');

      if (!isSuccess) {
        const msg =
          data.message ||
          'Could not deliver your message right now. Please send via your email app below.';
        setStatus('error');
        setErrorMsg(msg);
        return;
      }

      setStatus('success');
      setFormData({ name: '', email: '', message: '', botcheck: '' });
      setTimeout(() => {
        setStatus('idle');
        onClose();
      }, 2500);
    } catch (err) {
      clearTimeout(timeoutId);
      setStatus('error');
      setErrorMsg(
        err?.name === 'AbortError'
          ? 'The request timed out. Please use the email button below to send directly.'
          : 'Could not reach the form service. Please use the email button below to send directly.'
      );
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
            className="absolute inset-0 bg-[#0f172a]/55 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white border border-[#e2e8f0] rounded-2xl sm:rounded-3xl shadow-2xl"
            initial={{ scale: 0.94, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 24 }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              aria-label="Close contact dialog"
              className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#f8fafc] hover:bg-[#0f172a] text-[#0f172a] hover:text-white flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid md:grid-cols-2">
              {/* Left (bottom on mobile): Contact Info */}
              <div className="order-2 md:order-1 p-6 sm:p-8 md:p-10 bg-[#f8fafc]">
                <p className="text-[#2563eb] text-xs font-semibold tracking-widest uppercase mb-2.5 sm:mb-3">
                  Get in Touch
                </p>
                <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#0f172a] mb-2.5 sm:mb-3">
                  Let&apos;s Connect &amp; Collaborate
                </h2>
                <p className="text-[#475569] text-sm leading-relaxed mb-6 sm:mb-8">
                  Whether you want to discuss testing, automation, AI-driven QA, or potential collaborations, I&apos;d love to hear from you.
                </p>

                <div className="w-12 h-[2px] bg-[#2563eb] rounded mb-6 sm:mb-8" />

                <div className="flex items-center gap-4 mb-4 sm:mb-5">
                  <div className="w-10 h-10 rounded-full bg-[#2563eb]/10 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#2563eb]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[#475569] text-[11px] font-medium uppercase tracking-wider">Email</p>
                    <p className="text-[#0f172a] text-sm font-medium break-all">{personalInfo.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-6 sm:mb-8">
                  <div className="w-10 h-10 rounded-full bg-[#2563eb]/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#2563eb]" />
                  </div>
                  <div>
                    <p className="text-[#475569] text-[11px] font-medium uppercase tracking-wider">Location</p>
                    <p className="text-[#0f172a] text-sm font-medium">Lucknow, India</p>
                  </div>
                </div>

                <p className="text-[#475569] text-[11px] font-medium uppercase tracking-wider mb-3">Follow Me</p>
                <div className="flex gap-2.5">
                  <a
                    href={personalInfo.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-10 h-10 rounded-full bg-white border border-[#cbd5e1] flex items-center justify-center text-[#0f172a] hover:bg-[#2563eb] hover:text-white hover:border-[#2563eb] transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-10 h-10 rounded-full bg-white border border-[#cbd5e1] flex items-center justify-center text-[#0f172a] hover:bg-[#2563eb] hover:text-white hover:border-[#2563eb] transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Right (top on mobile): Form */}
              <div className="order-1 md:order-2 p-6 sm:p-8 md:p-10 bg-white pt-12 md:pt-10">
                {status === 'success' ? (
                  <motion.div
                    className="flex flex-col items-center justify-center h-full text-center py-8"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                  >
                    <CheckCircle className="w-14 h-14 text-emerald-500 mb-4" />
                    <h3 className="text-xl font-semibold text-[#0f172a] mb-2">Message Sent!</h3>
                    <p className="text-[#475569] text-sm">Thank you! I&apos;ll get back to you soon.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <input
                      type="checkbox"
                      name="botcheck"
                      checked={Boolean(formData.botcheck)}
                      onChange={(e) => setFormData(prev => ({ ...prev, botcheck: e.target.checked ? '1' : '' }))}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                    />
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        maxLength={100}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] text-[#0f172a] placeholder-[#8c9099] focus:bg-white focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/15 outline-none transition-all text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        maxLength={254}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] text-[#0f172a] placeholder-[#8c9099] focus:bg-white focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/15 outline-none transition-all text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-2">
                        Message
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Share your thoughts, ideas, or just say hello..."
                        maxLength={2000}
                        required
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] text-[#0f172a] placeholder-[#8c9099] focus:bg-white focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/15 outline-none transition-all text-sm resize-none"
                      />
                    </div>

                    {status === 'error' && errorMsg && (
                      <div className="rounded-xl bg-rose-50 border border-rose-200 p-3.5 text-sm text-rose-700 space-y-2.5">
                        <div className="flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                          <p className="leading-snug">{errorMsg}</p>
                        </div>
                        <button
                          type="button"
                          onClick={openMailClient}
                          className="w-full py-2 rounded-lg bg-white border border-rose-300 text-rose-700 hover:bg-rose-100 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          Send via Email App Instead
                        </button>
                      </div>
                    )}

                    <motion.button
                      type="submit"
                      disabled={status === 'sending'}
                      className="w-full py-3.5 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-60 shadow-[0_10px_24px_-8px_rgba(37,99,235,0.5)]"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {status === 'sending' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending...
                        </>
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
