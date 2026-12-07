import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';

const TagCard = ({ number, title, subtitle, text, link, className, aosDelay, aosType, pathLength, containerRef }) => {
  const ref = useRef(null);
  const [isActive, setIsActive] = useState(false);

  useMotionValueEvent(pathLength, 'change', (latest) => {
    if (!ref.current || !containerRef.current) return;
    const cardRect = ref.current.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();
    const triggerY = cardRect.top - containerRect.top + 50;
    const lineTipY = latest * containerRect.height;

    if (lineTipY >= triggerY && !isActive) setIsActive(true);
    else if (lineTipY < triggerY && isActive) setIsActive(false);
  });

  return (
    <div
      ref={ref}
      data-aos={aosType || 'fade-up'}
      data-aos-delay={aosDelay}
      className={`w-full max-w-sm rounded-3xl p-[2px] relative transition-all duration-500 z-10 ${className} ${
        isActive
          ? 'bg-gradient-to-br from-red-500 to-red-700 shadow-[0_0_35px_rgba(220,38,38,0.35)]'
          : 'bg-zinc-800 hover:bg-zinc-700'
      }`}
    >
      <div className="w-full h-full rounded-[1.35rem] bg-[#0b0b0f] p-7 flex flex-col">
        <span
          className={`text-xs font-bold uppercase tracking-widest mb-2 transition-colors ${
            isActive ? 'text-red-400' : 'text-zinc-400'
          }`}
        >
          {number}
        </span>

        <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white">{title}</h3>

        {subtitle && (
          <h4 className="text-xs font-bold mb-3 uppercase tracking-wider text-red-500 mt-1">
            {subtitle}
          </h4>
        )}

        <p className="text-sm leading-relaxed text-zinc-300">{text}</p>

        {link && (
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-red-400 hover:text-white mt-4 transition-colors"
          >
            {link.label} â†’
          </a>
        )}
      </div>
    </div>
  );
};

const Services = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });
  const pathLength = useSpring(scrollYProgress, { stiffness: 60, damping: 20, restDelta: 0.001 });

  return (
    <section
      id="experience"
      ref={containerRef}
      className="bg-[#0a0a0d] pt-24 pb-28 px-6 md:px-12 w-full relative overflow-hidden border-t border-red-600/20"
    >
      <div className="max-w-6xl mx-auto relative md:h-[1380px]">
        <div data-aos="fade-up" className="md:absolute top-6 left-0 md:w-[440px] z-20 mb-14 md:mb-0">
          <div className="inline-block border border-red-600/60 rounded-full px-4 py-1 text-xs font-bold uppercase tracking-widest mb-5 bg-red-600/10 text-red-400">
            Experience &amp; Education
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-[1.1] mb-5 tracking-tight">
            My Journey &amp; <span className="text-red-500">Milestones</span>
          </h2>
          <p className="text-zinc-400 text-base max-w-sm leading-relaxed">
            From shipping university web portals and handling 100+ daily admissions calls to supervising national exams under TCS and specializing in Cyber Security.
          </p>
        </div>

        {/* Desktop Animated Path */}
        <svg
          className="hidden md:block absolute top-0 left-0 w-full h-[1380px] pointer-events-none z-0"
          viewBox="0 0 1000 1380"
          preserveAspectRatio="none"
        >
          <path
            d="M 650,180 C 400,280 200,380 300,580 C 400,780 750,740 700,960 C 650,1160 400,1180 300,1240"
            fill="none"
            stroke="#27272a"
            strokeWidth="4"
            strokeDasharray="8 10"
          />
          <mask id="path-mask">
            <motion.path
              d="M 650,180 C 400,280 200,380 300,580 C 400,780 750,740 700,960 C 650,1160 400,1180 300,1240"
              fill="none"
              stroke="white"
              strokeWidth="20"
              style={{ pathLength }}
            />
          </mask>
          <path
            d="M 650,180 C 400,280 200,380 300,580 C 400,780 750,740 700,960 C 650,1160 400,1180 300,1240"
            fill="none"
            stroke="#ef4444"
            strokeWidth="4"
            strokeDasharray="8 10"
            mask="url(#path-mask)"
          />
        </svg>

        <div className="flex flex-col gap-7 items-center md:block relative z-10 w-full">
          <TagCard
            number="Feb 2026 â€“ Nov 2026 (Approx.)"
            title="Website & Operations Intern"
            subtitle="LJ University (LJICA)"
            text="Built and launched the official Placement & IT web page, maintained multiple university portals (PHP/Laravel, HTML/CSS, Git), handled ~100+ prospective student calls daily, and automated tracking with Power BI & Excel dashboards."
            link={{ label: 'View Live Placement Page', url: 'https://ljku.edu.in/website-placement-home' }}
            className="md:absolute md:top-[10px] md:right-[4%] lg:right-[8%] md:rotate-2"
            aosType="fade-left"
            aosDelay="100"
            pathLength={pathLength}
            containerRef={containerRef}
          />
          <TagCard
            number="2025 â€“ 2026"
            title="Examination Supervisor"
            subtitle="Tata Consultancy Services (TCS)"
            text="Supervised high-stakes national and government examinations including CMAT, NEET PG, Railway, and Pharmaceutical examsâ€”enforcing strict protocols, identity verification, and center security."
            className="md:absolute md:top-[420px] md:left-[4%] lg:left-[8%] md:-rotate-2"
            aosType="fade-right"
            aosDelay="150"
            pathLength={pathLength}
            containerRef={containerRef}
          />
          <TagCard
            number="2023 â€“ 2025"
            title="Private Educator"
            subtitle="Grades 1â€“8 â€¢ Self-Employed"
            text="Taught a comprehensive multi-subject curriculum over two years, adapting lesson plans to individual learning paces and strengthening mentorship and communication skills."
            className="md:absolute md:top-[720px] md:right-[4%] lg:right-[10%] md:rotate-1"
            aosType="fade-left"
            aosDelay="200"
            pathLength={pathLength}
            containerRef={containerRef}
          />
          <TagCard
            number="Jun 2024 â€“ May 2027 (Expected)"
            title="B.Sc. IT (Cyber Security)"
            subtitle="LJ University â€¢ Entering Sem 6"
            text="Completed Sem 5 specialization in Cyber Security (Wireshark, Kali Linux, Nmap, Cisco Packet Tracer, OWASP Top 10, Cryptography/PKI). SPI growth: 6.23 â†’ 7.18 â†’ 8.21 â†’ 9.17."
            className="md:absolute md:top-[1030px] md:left-[12%] lg:left-[22%] md:-rotate-1"
            aosType="fade-right"
            aosDelay="250"
            pathLength={pathLength}
            containerRef={containerRef}
          />
        </div>
      </div>
    </section>
  );
};

export default Services;
