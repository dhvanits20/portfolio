import { useState } from 'react';
import { FaCheckCircle, FaDownload, FaEnvelope, FaExclamationTriangle, FaGithub, FaLinkedin, FaPhone } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [feedback, setFeedback] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;

    setStatus('submitting');
    setFeedback('');

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch('https://formsubmit.co/ajax/dhvanitcshah172006@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          _subject: `Portfolio Contact from ${formData.name.trim()}`,
          _captcha: 'false',
        }),
        signal: controller.signal,
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Mail service temporarily unavailable');
      }

      setStatus('success');
      setFeedback('Message sent successfully! I will get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
      setFeedback(
        'The form relay is currently unavailable. Please email dhvanitcshah172006@gmail.com directly or use your email app below.'
      );
    } finally {
      clearTimeout(timeoutId);
    }
  };

  const mailtoHref = `mailto:dhvanitcshah172006@gmail.com?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${formData.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
  )}`;
  return (
    <section id="contact" className="py-24 bg-[#050507] text-white relative overflow-hidden border-t border-red-600/20">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-red-900 rounded-full blur-[150px] opacity-30 pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-zinc-800 rounded-full blur-[150px] opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col lg:flex-row gap-14">
        <div className="w-full lg:w-5/12 flex flex-col items-start" data-aos="fade-right">
          <div className="inline-block border border-red-600/60 rounded-full px-4 py-1 text-xs font-bold uppercase tracking-widest mb-5 bg-red-600/10 text-red-400">
            Get in touch
          </div>
          <h2 className="text-4xl sm:text-5xl font-black mb-5 tracking-tight">
            Let&apos;s build something <span className="text-red-500">impactful.</span>
          </h2>
          <p className="text-zinc-400 text-base mb-8 leading-relaxed">
            Open to collaborating on full-stack applications, cybersecurity projects, data analytics dashboards, and creative UI motion experiences.
          </p>

          <div className="flex flex-col gap-4 w-full">
            <a
              href="mailto:dhvanitcshah172006@gmail.com"
              className="flex items-center gap-4 group p-3.5 rounded-2xl bg-[#0b0b0f] border border-zinc-800 hover:border-red-600/60 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-red-600/15 text-red-400 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-colors">
                <FaEnvelope className="text-lg" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-zinc-500 uppercase">Email</span>
                <span className="text-sm sm:text-base font-bold text-white break-all">dhvanitcshah172006@gmail.com</span>
              </div>
            </a>

            <a
              href="tel:+919998322429"
              className="flex items-center gap-4 group p-3.5 rounded-2xl bg-[#0b0b0f] border border-zinc-800 hover:border-red-600/60 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-red-600/15 text-red-400 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-colors">
                <FaPhone className="text-lg" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-zinc-500 uppercase">Phone</span>
                <span className="text-sm sm:text-base font-bold text-white">+91 99983 22429</span>
              </div>
            </a>

            <div className="flex flex-wrap items-center gap-3 mt-3">
              <a
                href="https://github.com/dhvanits20"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-zinc-800 bg-[#0b0b0f] text-sm font-bold hover:bg-white hover:text-black transition-all"
              >
                <FaGithub className="text-lg" /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/dhvanitshah-/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-zinc-800 bg-[#0b0b0f] text-sm font-bold hover:bg-[#0A66C2] hover:border-[#0A66C2] transition-all"
              >
                <FaLinkedin className="text-lg" /> LinkedIn
              </a>
              <a
                href="/Dhvanit_Shah_Resume_ATS.pdf"
                download="Dhvanit_Shah_Resume_ATS.pdf"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-red-600 text-white text-sm font-bold hover:bg-red-700 transition-all"
              >
                <FaDownload /> Resume PDF
              </a>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-7/12" data-aos="fade-left" data-aos-delay="150">
          <form
            onSubmit={handleSubmit}
            className="bg-[#0b0b0f] p-8 md:p-10 rounded-3xl border border-zinc-800 shadow-[0_0_40px_rgba(220,38,38,0.08)] flex flex-col gap-5"
          >
            <h3 className="text-2xl font-black text-white">Send a Message</h3>

            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-all placeholder-zinc-600"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-all placeholder-zinc-600"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Message</label>
              <textarea
                id="message"
                name="message"
                required
                rows="4"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or opportunity..."
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-all resize-none placeholder-zinc-600"
              />
            </div>

            {status === 'success' && (
              <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/40 text-emerald-300 text-sm font-medium">
                <FaCheckCircle className="text-lg shrink-0 mt-0.5" />
                <span>{feedback}</span>
              </div>
            )}

            {status === 'error' && (
              <div className="flex flex-col gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/40 text-red-200 text-sm">
                <div className="flex items-start gap-2.5">
                  <FaExclamationTriangle className="text-base text-red-400 shrink-0 mt-0.5" />
                  <span>{feedback}</span>
                </div>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-2 self-start px-4 py-2 rounded-lg bg-white/10 hover:bg-white hover:text-black text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <FaEnvelope /> Open in Email App
                </a>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full mt-2 bg-red-600 text-white font-bold text-base py-3.5 rounded-xl hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-[0_0_20px_rgba(220,38,38,0.35)] cursor-pointer"
            >
              {status === 'submitting' ? 'Sending...' : 'Submit Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
