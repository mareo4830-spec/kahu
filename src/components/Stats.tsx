import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useCountUp, useInViewOnce } from '@/hooks/useCountUp';

const STATS = [
  { value: 260, prefix: '+', suffix: '', label: 'Reseñas' },
  { value: 4.5, prefix: '', suffix: '/5', label: 'Estrellas', decimals: 1 },
  { value: 10, prefix: '', suffix: '', label: 'Años de receta original' },
];

export default function Stats() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInViewOnce(ref);

  return (
    <section ref={ref} className="relative z-10 border-y border-gold-400/10 bg-[#0c0a09] py-20">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 px-6 sm:grid-cols-3">
        {STATS.map((stat, i) => (
          <StatItem key={i} {...stat} inView={inView} />
        ))}
      </div>
    </section>
  );
}

function StatItem({
  value,
  prefix,
  suffix,
  label,
  decimals = 0,
  inView,
}: {
  value: number;
  prefix: string;
  suffix: string;
  label: string;
  decimals?: number;
  inView: boolean;
}) {
  const display = useCountUp(value, 2200, inView);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="text-center"
    >
      <div className="font-display text-5xl font-semibold text-gold-300 text-glow sm:text-6xl">
        {prefix}
        {display.toFixed(decimals)}
        {suffix}
      </div>
      <div className="mt-3 font-sans text-[0.65rem] uppercase tracking-[0.35em] text-stone-500">
        {label}
      </div>
    </motion.div>
  );
}
