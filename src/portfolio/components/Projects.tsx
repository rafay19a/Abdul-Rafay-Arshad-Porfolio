import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: "Hired By AI",
    category: "AI Recruitment",
    impact: "60% reduction in HR workload",
    description: "An automated recruitment ecosystem using semantic search and voice-based AI interviewing. Built with Whisper, LLMs, and Streamlit.",
    link: "#",
    image: "/works/hired-by-ai.png",
    tags: ["NLP", "LLM", "Whisper", "Python"]
  },
  {
    title: "Buttertune",
    category: "E-commerce",
    impact: "Premium Skincare Platform",
    description: "A full-stack commerce engine designed for high-end organic products. Focused on SEO, speed, and conversion architecture.",
    link: "https://buttertuneskincare.com/",
    image: "/works/buttertune.png",
    tags: ["Full Stack", "E-commerce", "SEO"]
  },
  {
    title: "Shama-e-Hayat",
    category: "E-commerce",
    impact: "International Expansion",
    description: "Digital storefront for premium organic candles, facilitating market expansion from Pakistan to France with localized experiences.",
    link: "https://shama-e-hayat.vercel.app",
    image: "/works/shama-e-hayat.png",
    tags: ["Next.js", "Internationalization", "UX"]
  },
  {
    title: "Ora De Nuit",
    category: "Hospitality",
    impact: "Brand Digitization",
    description: "A sophisticated web presence for an American restaurant, focusing on visual storytelling and seamless reservation flows.",
    link: "https://ora-de-nuit.vercel.app",
    image: "/works/ora-de-nuit.png",
    tags: ["React", "UI/UX", "Hospitality"]
  },
  {
    title: "Roameo PMS",
    category: "SaaS",
    impact: "Hospitality Scaling",
    description: "Property management system specifically engineered for resorts in Kashmir. Handles enterprise bookings and guest logic.",
    link: "https://roameo-pms.vercel.app/",
    image: "/works/roameo-pms.png",
    tags: ["SaaS", "Management", "Property Tech"]
  },
  {
    title: "Kartarpur Journey",
    category: "Tourism",
    impact: "Heritage Tech",
    description: "Specialized platform for Sikh heritage tourism. Built with focus on accessibility and modern travel flows.",
    link: "https://kartarpur-journey-2uev.vercel.app",
    image: "/works/kartarpur-journey.png",
    tags: ["Next.js", "UX", "Travel"]
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="theme-dark pt-20 pb-28 md:pt-28 md:pb-40 bg-bg text-fg px-6 md:px-12 relative">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-end mb-20 md:mb-28 border-b border-fg/10 pb-12 md:pb-16">
          <div className="md:col-span-7">
            <span className="text-[9px] uppercase tracking-[0.4em] text-fg/45 block mb-6">02 / Portfolio</span>
            <h2 className="text-[15vw] md:text-[6vw] leading-[0.9] font-medium tracking-tighter-premium">Selected<br />Works.</h2>
          </div>
          <p className="md:col-span-4 md:col-start-9 text-fg/45 max-w-md font-light text-base md:text-lg leading-relaxed">
            Product-minded engineering across AI, commerce, hospitality, and travel. Each build pairs a measurable outcome with a distinct digital experience.
          </p>
        </div>

        <div className="space-y-24 md:space-y-36">
          {projects.map((project, index) => {
            const isReversed = index % 2 === 1;

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 56 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-12%" }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-20 group items-stretch"
              >
                <div className={`order-1 md:col-span-7 ${isReversed ? 'md:order-2' : 'md:order-1'}`}>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.title} project`}
                    className="project-visual block cursor-none"
                  >
                    <div className="project-frame">
                      <img
                        src={project.image}
                        alt={`${project.title} homepage`}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-navy-950/45 via-transparent to-accent/[0.05] transition-opacity duration-500 group-hover:opacity-70" aria-hidden="true" />
                      <span className="absolute top-4 left-4 md:top-6 md:left-6 rounded-full border border-accent/40 bg-navy-950/55 backdrop-blur-md px-4 py-2 text-[9px] uppercase tracking-[0.28em] text-white/80">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </a>
                </div>

                <div className={`order-2 md:col-span-5 flex flex-col justify-between border-t border-fg/10 pt-6 md:py-6 ${isReversed ? 'md:order-1' : 'md:order-2'}`}>
                  <div>
                    <div className="flex justify-between gap-6 items-start mb-10">
                      <span className="text-[9px] uppercase tracking-[0.3em] text-fg/35">{project.category}</span>
                      <span className="text-[9px] uppercase tracking-[0.18em] text-right font-medium text-fg/70">{project.impact}</span>
                    </div>

                    <h3 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tighter-premium mb-6 transition-transform duration-500 group-hover:translate-x-1">{project.title}</h3>
                    <p className="text-fg/50 text-base md:text-lg font-light leading-relaxed max-w-xl">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-10 md:mt-16">
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tags.map(tag => (
                        <span key={tag} className="rounded-full border border-fg/10 px-3 py-1.5 text-[9px] uppercase tracking-widest text-fg/35 transition-colors group-hover:border-fg/30 group-hover:text-fg/60">{tag}</span>
                      ))}
                    </div>
                    <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] font-bold border-b border-fg/20 pb-2 hover:border-fg hover:text-fg transition-colors">
                      View Project <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
