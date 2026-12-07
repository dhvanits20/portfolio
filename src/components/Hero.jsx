import { motion } from 'framer-motion';
import { FaDownload, FaGithub, FaLinkedin, FaShieldAlt } from 'react-icons/fa';
import profileImg from '../assets/profile.jpeg';

const Hero = () => {
  const highlights = [
    { value: '9.17', label: 'Sem 4 SPI (B.Sc. IT)' },
    { value: '100+', label: 'Daily Admissions Calls' },
    { value: 'ICMOTARSS', label: '2026 Research Paper' },
    { value: 'IEEE', label: 'Student Member' },
  ];

  return (
    <section id="home" className="relative w-full min-h-screen overflow-hidden flex items-center bg-[#050507]">
      <div className="absolute inset-y-0 right-0 w-full md:w-[76%] lg:w-[72%] z-0">
        <img
          src={profileImg}
          alt="Dhvanit Shah"
          className="w-full h-full object-cover object-[50%_20%] md:object-center brightness-105 contrast-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050507] from-0% via-[#050507]/60 via-28% to-transparent to-60% hidden md:block" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050507]/85 via-[#050507]/50 to-[#050507]/20 md:hidden" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050507] to-transparent" />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#050507]/60 to-transparent" />
      </div>

      <div className="relative z-20 px-6 pt-28 pb-16 md:px-12 max-w-7xl mx-auto flex flex-col justify-center w-full">
        <div className="max-w-xl lg:max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-600/15 border border-red-500/40 text-red-400 text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-sm"
          >
            <FaShieldAlt /> B.Sc. IT (Cyber Security Specialization) • LJ University
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="text-white text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black mb-5 tracking-tighter leading-[0.95]"
          >
            DHVANIT
            <br />
            <span className="text-red-500 drop-shadow-[0_0_24px_rgba(239,68,68,0.45)]">SHAH</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="text-zinc-200 text-base sm:text-lg lg:text-xl font-medium mb-8 max-w-2xl leading-relaxed"
          >
            Full-Stack Developer (<span className="text-white font-semibold">MERN, FastAPI, Laravel</span>),
            Cyber Security Specialist-in-training, Data Analytics practitioner, and UI Motion &amp; Creative Editing enthusiast.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="flex flex-wrap items-center gap-3.5 mb-12"
          >
            <a
              href="#projects"
              className="px-7 py-3.5 text-sm rounded-full bg-red-600 text-white font-bold hover:bg-white hover:text-black transition-all shadow-[0_0_25px_rgba(220,38,38,0.45)]"
            >
              Explore Projects
            </a>
            <a
              href="/Dhvanit_Shah_Resume_ATS.pdf"
              download="Dhvanit_Shah_Resume_ATS.pdf"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-white font-bold hover:bg-white hover:text-black transition-all"
            >
              <FaDownload /> Download Resume
            </a>
            <a
              href="https://github.com/dhvanits20"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
            >
              <FaGithub className="text-xl" />
            </a>
            <a
              href="https://www.linkedin.com/in/dhvanitshah-/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-[#0A66C2] hover:border-[#0A66C2] transition-all"
            >
              <FaLinkedin className="text-xl" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl"
          >
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 px-4 py-3 hover:border-red-500/50 transition-colors"
              >
                <div className="text-lg sm:text-xl font-black text-white">{item.value}</div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mt-0.5">
                  {item.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
