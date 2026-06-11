import { motion } from 'framer-motion';
import { ArrowUpRight, Award, CheckCircle2, Layers3 } from 'lucide-react';

const experiences = [
  {
    title: "Data Science Lead Intern",
    company: "Ram Burners",
    period: "Mar — May 2025",
    description: "Developed automated data processing workflows and predictive ML models to drive executive decision-making."
  },
  {
    title: "AI Systems Intern",
    company: "InternCraft",
    period: "Jul — Sep 2025",
    description: "Engineered production-level data pipelines and high-accuracy dashboards for real-world client datasets."
  },
  {
    title: "Technical Content Strategist",
    company: "Spreadcheaters",
    period: "Sep — Dec 2024",
    description: "Crafted SEO-driven technical architecture narratives and market expansion strategies."
  }
];

const capabilities = [
  {
    title: "AI & Intelligence",
    icon: Layers3,
    skills: ["NLP systems", "LLM integration", "Prompt architecture", "Semantic search", "Whisper STT"]
  },
  {
    title: "Product Engineering",
    icon: CheckCircle2,
    skills: ["React / Next.js", "TypeScript", "Python", "Node.js", "REST APIs", "PostgreSQL"]
  },
  {
    title: "Delivery & Growth",
    icon: Award,
    skills: ["Data pipelines", "Cloud deployment", "SEO systems", "Performance", "Product strategy"]
  }
];

export const Experience = () => {
  return (
    <section id="capabilities" className="py-28 md:py-40 bg-[#030303] px-6 md:px-12 border-t border-white/[0.07] relative overflow-hidden">
      <div className="absolute inset-0 experience-glow pointer-events-none" aria-hidden="true" />

      <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start"
        >
          <span className="text-[9px] uppercase tracking-[0.4em] text-white/35 block mb-6">02 / Experience & Stack</span>
          <h2 className="text-[14vw] sm:text-7xl lg:text-[5.5vw] leading-[0.92] font-medium tracking-tighter-premium mb-8">
            Built to<br />make impact.
          </h2>
          <p className="text-white/45 font-light leading-relaxed max-w-md mb-10">
            I bridge intelligent systems and thoughtful product engineering, turning ambitious ideas into scalable experiences people can actually use.
          </p>

          <div className="grid grid-cols-2 border-y border-white/10 mb-8">
            <div className="py-6 border-r border-white/10">
              <strong className="text-4xl md:text-5xl font-medium tracking-tighter-premium block mb-2">2+</strong>
              <span className="text-[9px] uppercase tracking-[0.25em] text-white/35">Years building</span>
            </div>
            <div className="py-6 pl-6">
              <strong className="text-4xl md:text-5xl font-medium tracking-tighter-premium block mb-2">6</strong>
              <span className="text-[9px] uppercase tracking-[0.25em] text-white/35">Products shipped</span>
            </div>
          </div>

          <div className="glass-card flex items-center justify-between gap-4 p-5">
            <div>
              <span className="text-[9px] uppercase tracking-[0.28em] text-white/30 block mb-2">Availability</span>
              <span className="text-sm text-white/75">Open to select opportunities</span>
            </div>
            <span className="relative flex h-2.5 w-2.5" aria-label="Available">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-50" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300" />
            </span>
          </div>
        </motion.div>

        <div className="lg:col-span-8 lg:col-start-5">
          <div id="experience" className="scroll-mt-28 flex items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-[9px] uppercase tracking-[0.35em] text-white/30 block mb-3">Career timeline</span>
              <h3 className="text-3xl md:text-4xl tracking-tighter-premium font-medium">Selected experience</h3>
            </div>
            <span className="hidden sm:block text-[9px] uppercase tracking-[0.28em] text-white/25">2024 — Present</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16 md:mb-20">
            {experiences.map((exp, index) => (
              <motion.article
                key={`${exp.company}-${index}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
                className={`glass-card group p-6 md:p-7 min-h-60 flex flex-col justify-between ${index === 0 ? 'md:col-span-2' : ''}`}
              >
                <div className="flex justify-between gap-5 mb-12">
                  <span className="text-[9px] uppercase tracking-[0.25em] text-white/30">{exp.period}</span>
                  <ArrowUpRight className="h-4 w-4 text-white/20 transition-all duration-300 group-hover:text-white/60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div>
                  <h4 className="text-2xl md:text-3xl tracking-tight font-medium mb-2">{exp.company}</h4>
                  <p className="text-xs uppercase tracking-[0.18em] text-white/35 mb-5">{exp.title}</p>
                  <p className="text-sm text-white/45 leading-relaxed font-light">{exp.description}</p>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="flex items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-[9px] uppercase tracking-[0.35em] text-white/30 block mb-3">Working knowledge</span>
              <h3 className="text-3xl md:text-4xl tracking-tighter-premium font-medium">Capabilities</h3>
            </div>
            <span className="hidden sm:block text-[9px] uppercase tracking-[0.28em] text-white/25">Strategy to ship</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {capabilities.map(({ title, icon: Icon, skills }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
                className="glass-card p-6 group"
              >
                <Icon className="h-5 w-5 text-white/35 mb-10 transition-colors group-hover:text-white/75" strokeWidth={1.4} />
                <h4 className="text-lg tracking-tight font-medium mb-5">{title}</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.map(skill => (
                    <span key={skill} className="rounded-full border border-white/[0.08] px-2.5 py-1.5 text-[9px] tracking-wide text-white/35">{skill}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
