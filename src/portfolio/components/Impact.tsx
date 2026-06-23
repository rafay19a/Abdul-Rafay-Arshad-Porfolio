import { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, animate, useTransform } from 'framer-motion';

const stats = [
  { label: "AI Workload Reduction", value: 60, prefix: "", suffix: "%", decimals: 0 },
  { label: "Systems Built", value: 5, prefix: "", suffix: "+", decimals: 0 },
  { label: "Performance Boost", value: 2.4, prefix: "", suffix: "x", decimals: 1 },
  { label: "Years Experience", value: 2, prefix: "", suffix: "+", decimals: 0 }
];

type Stat = (typeof stats)[number];

const Counter = ({ stat }: { stat: Stat }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const count = useMotionValue(0);
  const display = useTransform(count, (v) => `${stat.prefix}${v.toFixed(stat.decimals)}${stat.suffix}`);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, stat.value, { duration: 1.6, ease: [0.16, 1, 0.3, 1] });
    return controls.stop;
  }, [inView, count, stat.value]);

  return <motion.span ref={ref}>{display}</motion.span>;
};

export const Impact = () => {
  return (
    <section className="theme-light py-24 md:py-32 bg-bg text-fg px-6 md:px-12 border-t border-fg/5">
      <div className="max-w-screen-2xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-left border-l-2 border-accent/40 pl-4 md:pl-6"
          >
            <span className="text-[9px] uppercase tracking-[0.32em] text-fg/45 block mb-5 max-w-32 leading-relaxed">{stat.label}</span>
            <span className="text-5xl md:text-7xl font-medium tracking-tighter-premium text-fg">
              <Counter stat={stat} />
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
