import { motion } from 'framer-motion';

const stats = [
  { label: "AI Workload Reduction", value: "60%" },
  { label: "Systems Built", value: "5+" },
  { label: "Performance Boost", value: "2.4x" },
  { label: "Years Experience", value: "2+" }
];

export const Impact = () => {
  return (
    <section className="py-24 md:py-32 bg-black px-6 md:px-12 border-t border-white/5">
      <div className="max-w-screen-2xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 1 }}
            className="text-left border-l border-white/10 pl-4 md:pl-6"
          >
            <span className="text-[9px] uppercase tracking-[0.32em] text-white/35 block mb-5 max-w-32 leading-relaxed">{stat.label}</span>
            <span className="text-5xl md:text-7xl font-medium tracking-tighter-premium">{stat.value}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
