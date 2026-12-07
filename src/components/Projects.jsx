import { useState } from 'react';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const projects = [
    {
      title: 'Suraksha Saathi AI',
      category: 'Cyber & AI',
      badge: 'The Maverick Effect Challenge',
      description:
        'Multilingual AI Guardian protecting first-time digital banking users from scam calls, fake UPI collect requests ("PAY" vs. "RECEIVE"), phishing, and loan scams.',
      stack: ['React', 'Vite', 'n8n', 'Google Gemini API'],
      github: 'https://github.com/dhvanits20/suraksha-saathi-demo',
    },
    {
      title: 'ENDGAME â€” Multi-Game Web Platform',
      category: 'Full-Stack',
      badge: 'UDP Capstone Project',
      description:
        'Full-stack MERN platform executing HTML5, Java (.jar via CheerpJ WebAssembly), Python (.py via Pyodide), and 3D (.obj/.mtl via Three.js) apps inside an isolated browser sandbox with JWT/Bcrypt RBAC, anti-tamper /uploads protection (HTTP 403), and jsPDF reports.',
      stack: ['MongoDB', 'Express 5', 'React 19', 'Node.js', 'WebAssembly', 'Three.js'],
      github: 'https://github.com/dhvanits20/UDP-Project',
    },
    {
      title: 'For-Papa â€” Memory & Media App',
      category: 'Full-Stack',
      badge: 'Production Deployed',
      description:
        'Containerized full-stack web application featuring asynchronous FastAPI endpoints, MongoDB (Motor) persistence, JWT/Bcrypt auth, and Cloudinary media storage.',
      stack: ['FastAPI', 'MongoDB', 'React', 'Tailwind CSS', 'Docker', 'Cloudinary'],
      github: 'https://github.com/dhvanits20/for-papa',
      live: 'https://for-papa.vercel.app',
    },
    {
      title: 'The Sentinel Rail-Grid',
      category: 'Research & Hackathons',
      badge: 'ICMOTARSS-2026 Paper & Poster',
      description:
        'Co-authored and presented "A Bi-Level AI-Vision and Long-Range RFID Framework for Autonomous Ticket Verification and Passenger Safety in High-Density Railway Networks" at LJK University & IFERP Academy (16 CPD credit hours).',
      stack: ['AI-Vision', 'Long-Range RFID', 'Smart Systems', 'Motion Demo'],
      github: 'https://github.com/dhvanits20/paper-poster',
    },
    {
      title: 'LJ University Placement & IT Portal',
      category: 'Full-Stack',
      badge: 'LJICA Internship Deliverable',
      description:
        'Designed, built, and maintained the live Placement & IT section page along with university portal updates, admissions workflow automation, and Power BI analytics.',
      stack: ['PHP', 'Laravel', 'HTML5', 'CSS3', 'Git', 'Power BI'],
      live: 'https://ljku.edu.in/website-placement-home',
    },
    {
      title: 'Adobe University Hackathon & TECHNOFEST',
      category: 'Research & Hackathons',
      badge: 'Hackathons 2026',
      description:
        'Participated in the Adobe University Hackathon (via Unstop, Aug 2026) and competed at TECHNOFEST 2026 (Ganpat University, Mar 2026) in Web App Development Using AI Tools and Startup/Idea Pitching.',
      stack: ['Rapid Prototyping', 'AI Tools', 'Product Pitching'],
      github: 'https://github.com/dhvanits20/technofest',
    },
  ];

  const filters = ['All', 'Cyber & AI', 'Full-Stack', 'Research & Hackathons'];
  const visible = activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 bg-[#050507] text-white border-t border-red-600/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12" data-aos="fade-up">
          <div>
            <div className="inline-block border border-red-600/60 rounded-full px-4 py-1 text-xs font-bold uppercase tracking-widest mb-4 bg-red-600/10 text-red-400">
              Selected Work
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">
              Projects, Hackathons &amp; <span className="text-red-500">Research</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeFilter === filter
                    ? 'bg-red-600 text-white shadow-[0_0_18px_rgba(220,38,38,0.4)]'
                    : 'bg-[#0e0e13] text-zinc-400 border border-zinc-800 hover:border-red-500/50 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((project, idx) => (
            <div
              key={project.title}
              data-aos="fade-up"
              data-aos-delay={idx * 60}
              className="group rounded-3xl bg-[#0b0b0f] border border-zinc-800 hover:border-red-600/70 p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-red-600/15 border border-red-500/30 text-red-400 text-[11px] font-bold uppercase tracking-wider">
                    {project.badge}
                  </span>
                </div>
                <h3 className="text-xl font-black text-white group-hover:text-red-400 transition-colors mb-3">
                  {project.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-5">{project.description}</p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-black border border-zinc-800 text-[11px] font-semibold text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-3 border-t border-zinc-800/80">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-200 hover:text-red-400 transition-colors"
                    >
                      <FaGithub /> Repository
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-red-400 hover:text-white transition-colors"
                    >
                      <FaExternalLinkAlt /> Live Site
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
