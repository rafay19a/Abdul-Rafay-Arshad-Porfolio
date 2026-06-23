import { motion } from 'framer-motion';

export const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 w-full z-[100] px-6 md:px-12 py-6 md:py-8 grid grid-cols-2 md:grid-cols-3 items-center mix-blend-difference"
    >
      <div className="text-xl font-medium tracking-tighter">AR.</div>
      <div className="hidden md:flex justify-center gap-10 text-[10px] uppercase tracking-[0.2em] font-medium">
        <a href="#projects" className="hover:text-white/50 transition-colors">Projects</a>
        <a href="#analytics" className="hover:text-white/50 transition-colors">Analytics</a>
        <a href="#capabilities" className="hover:text-white/50 transition-colors">Capabilities</a>
        <a href="#experience" className="hover:text-white/50 transition-colors">Experience</a>
      </div>
      <a href="mailto:rafay19a@gmail.com" className="justify-self-end px-5 py-2 border border-white rounded-full text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-all">
        Contact
      </a>
    </motion.nav>
  );
};
