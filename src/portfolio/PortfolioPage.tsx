import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Impact } from './components/Impact';
import { TechMarquee } from './components/TechMarquee';
import { Analytics } from './components/Analytics';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { CustomCursor } from './components/CustomCursor';

const PortfolioPage = () => {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-bg min-h-screen text-fg cursor-none overflow-x-hidden font-sans">
        {/* Accent scroll-progress bar pinned to the top of the viewport */}
        <motion.div
          style={{ scaleX: progress }}
          className="fixed top-0 left-0 right-0 z-[200] h-[3px] origin-left bg-accent shadow-[0_0_14px_rgb(91_140_255_/_0.6)]"
        />
        <CustomCursor />
        <Navbar />
        <Hero />
        <Impact />
        <TechMarquee />
        <Analytics />
        <div className="relative">
          <Projects />
          <Experience />
        </div>

        <footer className="theme-dark py-28 md:py-36 border-t border-fg/5 bg-bg text-fg px-6 md:px-12 relative overflow-hidden">
          {/* Background text decoration */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30vw] font-bold text-fg/[0.02] tracking-tighter-premium pointer-events-none select-none">
            RAFAY
          </div>

          <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-end gap-24 relative z-10">
            <div>
              <h2 className="text-[10vw] md:text-[6vw] font-medium text-fg mb-12 tracking-tighter-premium leading-none">Let's build<br />the future.</h2>
              <a href="mailto:rafay19a@gmail.com" className="text-2xl md:text-4xl font-light text-fg/40 hover:text-fg transition-colors duration-500 border-b border-fg/10 hover:border-fg pb-4">
                rafay19a@gmail.com
              </a>
            </div>

            <div className="flex flex-col items-end gap-12">
              <div className="flex gap-12">
                <a href="https://www.linkedin.com/in/abdul-rafay-arshad-a39b1b229?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer" className="text-[10px] uppercase tracking-[0.4em] text-fg/40 hover:text-fg transition-colors">
                  LinkedIn
                </a>
                <a href="https://github.com/rafay19a" target="_blank" rel="noreferrer" className="text-[10px] uppercase tracking-[0.4em] text-fg/40 hover:text-fg transition-colors">
                  GitHub
                </a>
              </div>

              <div className="text-fg/20 text-[10px] uppercase tracking-[0.3em] font-medium">
                © {new Date().getFullYear()} • ARSHAD — ALL RIGHTS RESERVED
              </div>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
};

export default PortfolioPage;
