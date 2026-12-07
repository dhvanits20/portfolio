import { useState, useEffect } from 'react';
import { FaDownload } from 'react-icons/fa';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Credentials', href: '#credentials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050507]/92 backdrop-blur-md py-3.5 shadow-lg border-b border-red-600/25'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#home" className="text-2xl font-black tracking-tighter text-white">
          DHVANIT<span className="text-red-600">.</span>
        </a>

        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-bold uppercase tracking-widest text-zinc-300 hover:text-red-500 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="/Dhvanit_Shah_Resume_ATS.pdf"
            download="Dhvanit_Shah_Resume_ATS.pdf"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-600 text-white text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-all shadow-[0_0_15px_rgba(220,38,38,0.35)]"
          >
            <FaDownload className="text-[11px]" /> Resume
          </a>
        </div>

        <button
          aria-label="Toggle Menu"
          className="lg:hidden text-white hover:text-red-500 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            )}
          </svg>
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#0a0a0d]/98 backdrop-blur-xl border-t border-red-600/30 py-6 flex flex-col items-center gap-5 shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-white text-sm font-bold uppercase tracking-widest hover:text-red-500 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="/Dhvanit_Shah_Resume_ATS.pdf"
            download="Dhvanit_Shah_Resume_ATS.pdf"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-red-600 text-white text-xs font-bold uppercase tracking-wider"
          >
            <FaDownload /> Download Resume
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
