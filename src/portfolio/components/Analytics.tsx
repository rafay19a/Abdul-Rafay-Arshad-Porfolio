import { useRef, type ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Cell,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Tooltip,
} from 'recharts';

// Light-theme palette — muted navy/slate scale (no electric blue).
const NAVY = '#0a1024';        // navy ink
const SLATE = '#3a4a78';       // mid slate-navy
const INK = '#0a1024';
const GRID = 'rgba(10, 16, 36, 0.08)';

const skills = [
  { name: 'AI / ML', value: 92 },
  { name: 'Frontend', value: 88 },
  { name: 'Backend', value: 80 },
  { name: 'Data / NLP', value: 85 },
  { name: 'UX / Product', value: 74 },
];

const impactOverTime = [
  { year: '2022', projects: 1, performance: 20 },
  { year: '2023', projects: 2, performance: 45 },
  { year: '2024', projects: 4, performance: 72 },
  { year: '2025', projects: 6, performance: 100 },
];

const techDistribution = [
  { name: 'AI Systems', value: 35 },
  { name: 'E-commerce', value: 25 },
  { name: 'SaaS', value: 20 },
  { name: 'Hospitality', value: 12 },
  { name: 'Travel', value: 8 },
];

const PIE_COLORS = ['#0a1024', '#26365c', '#4a5a85', '#8793b3', '#c2c9da'];

type TooltipEntry = { name?: string | number; value?: string | number };

const ChartTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TooltipEntry[];
  label?: string | number;
}) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-accent/40 bg-navy-900 px-3.5 py-2.5 shadow-xl">
      {label !== undefined && label !== '' && (
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/50 mb-1">{label}</p>
      )}
      {payload.map((entry) => (
        <p key={String(entry.name)} className="text-xs font-medium text-white">
          <span className="capitalize text-white/60">{entry.name}: </span>
          {entry.value}
        </p>
      ))}
    </div>
  );
};

const ChartCard = ({
  index,
  eyebrow,
  title,
  children,
  className = '',
}: {
  index: number;
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-12%' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className={`glass-card rounded-2xl p-6 md:p-7 ${className}`}
    >
      <span className="text-[9px] uppercase tracking-[0.32em] text-fg/45 block mb-2">{eyebrow}</span>
      <h3 className="text-lg md:text-xl font-medium tracking-tight mb-6">{title}</h3>
      {/* Mount chart only once in view so Recharts animates on scroll. */}
      <div className="h-56 md:h-64">{inView ? children : null}</div>
    </motion.div>
  );
};

export const Analytics = () => {
  return (
    <section id="analytics" className="theme-light bg-bg text-fg py-24 md:py-32 px-6 md:px-12 border-t border-fg/[0.07]">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-end mb-16 md:mb-20 border-b border-fg/10 pb-12 md:pb-16">
          <div className="md:col-span-7">
            <span className="text-[9px] uppercase tracking-[0.4em] text-fg/45 block mb-6">01 / Analytics</span>
            <h2 className="text-[12vw] md:text-[5vw] leading-[0.9] font-medium tracking-tighter-premium">By the<br />numbers.</h2>
          </div>
          <p className="md:col-span-4 md:col-start-9 text-fg/55 max-w-md font-light text-base md:text-lg leading-relaxed">
            A snapshot of where the work lands — capability depth, momentum over time, and how projects span across domains.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6">
          {/* Skill proficiency — horizontal bars */}
          <ChartCard index={0} eyebrow="Capability depth" title="Skill proficiency">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skills} layout="vertical" margin={{ left: 8, right: 16, top: 4, bottom: 4 }}>
                <CartesianGrid horizontal={false} stroke={GRID} />
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis
                  type="category"
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  width={86}
                  tick={{ fill: INK, fontSize: 11, opacity: 0.7 }}
                />
                <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(10,16,36,0.05)' }} />
                <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={16} animationDuration={1400}>
                  {skills.map((entry, i) => (
                    <Cell key={entry.name} fill={i % 2 === 0 ? NAVY : SLATE} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Tech distribution — donut */}
          <ChartCard index={1} eyebrow="Where work lands" title="Tech distribution">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip content={<ChartTooltip />} />
                <Pie
                  data={techDistribution}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="55%"
                  outerRadius="85%"
                  paddingAngle={3}
                  stroke="none"
                  animationDuration={1200}
                >
                  {techDistribution.map((entry, i) => (
                    <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-4 -mb-1">
              {techDistribution.map((entry, i) => (
                <span key={entry.name} className="flex items-center gap-1.5 text-[10px] text-fg/60">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }} />
                  {entry.name}
                </span>
              ))}
            </div>
          </ChartCard>

          {/* Impact over time — area */}
          <ChartCard index={2} eyebrow="Momentum" title="Impact over time" className="lg:col-span-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={impactOverTime} margin={{ left: 0, right: 8, top: 8, bottom: 4 }}>
                <defs>
                  <linearGradient id="perfGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={SLATE} stopOpacity={0.3} />
                    <stop offset="100%" stopColor={SLATE} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke={GRID} />
                <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: INK, fontSize: 11, opacity: 0.6 }} />
                <YAxis axisLine={false} tickLine={false} width={28} tick={{ fill: INK, fontSize: 11, opacity: 0.5 }} />
                <Tooltip content={<ChartTooltip />} cursor={{ stroke: NAVY, strokeOpacity: 0.25 }} />
                <Area
                  type="monotone"
                  dataKey="performance"
                  stroke={NAVY}
                  strokeWidth={2.5}
                  fill="url(#perfGradient)"
                  animationDuration={1600}
                  dot={{ fill: NAVY, r: 3 }}
                  activeDot={{ r: 5 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>
    </section>
  );
};
