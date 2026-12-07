import profileImage from '../assets/profile2.jpeg';

const About = () => {
  const skillGroups = [
    {
      category: 'Cyber Security & Networking',
      items: ['Wireshark', 'Kali Linux', 'Nmap', 'Cisco Packet Tracer', 'OWASP Top 10', 'Cryptography / PKI', 'JWT & Bcrypt', 'RBAC', 'DNS / OSINT'],
    },
    {
      category: 'Full-Stack & Languages',
      items: ['React 19', 'Node.js', 'Express.js', 'FastAPI', 'PHP / Laravel', 'Python', 'Java', 'JavaScript', 'C++ / C'],
    },
    {
      category: 'Data, Cloud & Automation',
      items: ['MongoDB', 'MySQL', 'Oracle SQL', 'Power BI', 'MS Excel', 'Docker', 'n8n Workflows', 'Cloudinary', 'Git & GitHub'],
    },
    {
      category: 'UI Animation & Creative Editing',
      items: ['Framer Motion', 'Three.js', 'AOS Animations', 'Tailwind CSS v4', 'UI Prototyping', 'Demo Video & Motion Editing'],
    },
  ];

  const spiTrack = [
    { sem: 'Sem 1', spi: '6.23', pct: '62%' },
    { sem: 'Sem 2', spi: '7.18', pct: '72%' },
    { sem: 'Sem 3', spi: '8.21', pct: '82%' },
    { sem: 'Sem 4', spi: '9.17', pct: '92%' },
  ];

  return (
    <section id="about" className="py-24 bg-[#050507] text-white overflow-hidden relative border-t border-red-600/20">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#222_1px,transparent_1px),linear-gradient(to_bottom,#222_1px,transparent_1px)] bg-[size:44px_44px] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col lg:flex-row items-start gap-14">
        {/* Left Visual Column */}
        <div data-aos="fade-right" className="w-full lg:w-5/12 flex flex-col items-center lg:items-start gap-8">
          <div className="relative w-full max-w-sm aspect-[4/5] rounded-3xl overflow-hidden shadow-[14px_14px_0px_0px_rgba(220,38,38,1)] border-2 border-white/90">
            <img
              src={profileImage}
              alt="Dhvanit Shah"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-black/85 backdrop-blur-md border border-red-500/40 rounded-2xl p-4">
              <div className="text-xs font-bold uppercase tracking-widest text-red-400">LJ University • B.Sc. IT</div>
              <div className="text-sm font-bold text-white mt-0.5">
                Entering Sem 6 • Cyber Security Track
              </div>
              <div className="text-xs text-zinc-400 mt-1">Sem 4 SPI: 9.17 • Full-Stack &amp; AppSec</div>
            </div>
          </div>

          {/* Academic SPI Progression Card */}
          <div className="w-full max-w-sm rounded-2xl bg-[#0e0e13] border border-zinc-800 p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Academic Growth (SPI)</span>
              <span className="text-xs font-bold text-red-400">Sem 4: 9.17</span>
            </div>
            <div className="space-y-2.5">
              {spiTrack.map((item) => (
                <div key={item.sem} className="flex items-center gap-3">
                  <span className="text-xs font-bold text-zinc-400 w-12">{item.sem}</span>
                  <div className="flex-1 h-2 rounded-full bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-red-700 to-red-500"
                      style={{ width: item.pct }}
                    />
                  </div>
                  <span className="text-xs font-black text-white w-9 text-right">{item.spi}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Text & Skills Matrix */}
        <div data-aos="fade-left" className="w-full lg:w-7/12 flex flex-col items-start">
          <div className="inline-block border border-red-600/60 rounded-full px-4 py-1 text-xs font-bold uppercase tracking-widest mb-5 bg-red-600/10 text-red-400">
            About Me
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6 leading-tight tracking-tight text-white">
            Building <span className="text-red-500">secure</span> systems, clean interfaces &amp; data-driven solutions.
          </h2>

          <p className="text-zinc-300 text-base sm:text-lg mb-4 leading-relaxed">
            I&apos;m a B.Sc. IT student at <strong>LJ University, Ahmedabad</strong> (entering 6th Semester with a
            <strong> Semester 5 Cyber Security specialization</strong>). Over the past year, I&apos;ve combined full-stack
            engineering with real-world university operations—building the official{' '}
            <a
              href="https://ljku.edu.in/website-placement-home"
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-400 underline hover:text-red-300"
            >
              LJ University Placement &amp; IT Portal
            </a>{' '}
            during my 9-month internship at LJICA and supervising national examinations under TCS.
          </p>

          <p className="text-zinc-400 text-base mb-8 leading-relaxed">
            Beyond code and security labs (Wireshark, Kali Linux, Nmap, Cisco Packet Tracer), I actively build AI and
            WebAssembly prototypes in hackathons, co-authored an international conference paper (ICMOTARSS-2026), and
            enjoy crafting smooth <strong>UI animations and creative video/motion edits</strong>.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            {skillGroups.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl bg-[#0e0e13] border border-zinc-800/90 p-5 hover:border-red-600/50 transition-colors"
              >
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-red-400 mb-3">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 bg-black/70 border border-zinc-800 rounded-lg text-xs font-semibold text-zinc-200 hover:border-red-500/60 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
