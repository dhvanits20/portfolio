
const Footer = () => {
  return (
    <footer className="bg-[#0a0a0d] py-8 border-t border-red-600/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider">
          &copy; {new Date().getFullYear()} Dhvanit Shah. All rights reserved.
        </p>

        <div className="text-xs text-zinc-500 font-bold uppercase tracking-wider">
          Built with React 19, Tailwind CSS &amp; Framer Motion
        </div>
      </div>
    </footer>
  );
};

export default Footer;
