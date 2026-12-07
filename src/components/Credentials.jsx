import { FaAward, FaCertificate, FaShieldAlt, FaUsers } from 'react-icons/fa';

const Credentials = () => {
  const highlights = [
    {
      icon: FaShieldAlt,
      title: 'Deloitte Job Simulations (Forage)',
      meta: 'Apr â€“ Jun 2025',
      detail: 'Completed Deloitte Cyber Job Simulation and Data Analytics Job Simulation (Data Analysis & Forensic Technology).',
    },
    {
      icon: FaAward,
      title: 'IEEE Student Member',
      meta: 'Gujarat Section â€¢ ID #102485428',
      detail: 'Active IEEE Student Member in good standing through December 2026.',
    },
    {
      icon: FaUsers,
      title: 'Conferences & Leadership',
      meta: 'ICMOTARSS-2026 & ICRAECA-2025',
      detail: 'Presented research paper & poster at ICMOTARSS-2026 (16 CPD hours) and volunteered at ICRAECA-2025.',
    },
    {
      icon: FaCertificate,
      title: 'Verified Technical Certifications',
      meta: 'Coursera â€¢ Microsoft â€¢ IBM â€¢ Simplilearn',
      detail: 'IBM Data Analytics, Yonsei IoT & Cloud, Microsoft 365 Fundamentals (Honors), UC Santa Cruz C/C++, UMich HTML/CSS/JS, Oracle SQL, PHP, Ganpat Univ. Smart AI Safe AI.',
    },
  ];

  return (
    <section id="credentials" className="py-24 bg-[#0a0a0d] text-white border-t border-red-600/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-12" data-aos="fade-up">
          <div className="inline-block border border-red-600/60 rounded-full px-4 py-1 text-xs font-bold uppercase tracking-widest mb-4 bg-red-600/10 text-red-400">
            Credentials &amp; Memberships
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Certifications &amp; <span className="text-red-500">Recognition</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="rounded-3xl bg-[#050507] border border-zinc-800 p-7 flex gap-5 items-start hover:border-red-600/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-2xl bg-red-600/15 border border-red-500/30 text-red-400 flex items-center justify-center shrink-0">
                  <Icon className="text-xl" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-red-400 mb-1">
                    {item.meta}
                  </div>
                  <h3 className="text-xl font-black text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Credentials;
