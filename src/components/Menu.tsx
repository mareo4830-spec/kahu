import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { UtensilsCrossed, Beer, Wine } from 'lucide-react';

const PILLARS = [
  {
    icon: UtensilsCrossed,
    title: 'El Sabor',
    desc: 'Calamares en su tinta, tortilla y las icónicas croquetas clásicas. 12 variedades que cambian la regla.',
    img: 'https://images.pexels.com/photos/30877123/pexels-photo-30877123.jpeg?auto=compress&cs=tinysrgb&w=900',
    linkText: 'Ver comidas',
    linkUrl: '/public/carta-comida.html'
    },
  {
    icon: Beer,
    title: 'El Grifo',
    desc: 'Gran variedad de IPAs, lagers y tostadas. Tirada perfecta, temperatura exacta, espuma de pub.',
    img: 'https://images.pexels.com/photos/1267681/pexels-photo-1267681.jpeg?auto=compress&cs=tinysrgb&w=900',
    linkText: 'Ver cervezas',
    linkUrl: '/public/carta-cervezas.html',
  },
  {
    icon: Wine,
    title: 'La Copa',
    desc: 'El especial gin tonic con laurel. Coctelería de autor con la vuelta justa a cada clásico.',
    img: 'https://images.pexels.com/photos/7376780/pexels-photo-7376780.jpeg?auto=compress&cs=tinysrgb&w=900',
    linkText: 'Ver bebidas',
    linkUrl: '/public/carta-bebidas.html',
  },
];

export default function Menu() {
  return (
    <section id="carta" className="relative overflow-hidden bg-[#0a0908] py-28">
      <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-gold-400/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeader
          kicker="La Carta"
          title="Tres pilares, una sola obsesión"
          subtitle="Cada detalle está pensado. Desde la tirada hasta la última gota de la copa."
        />

        <div className="mx-auto mt-16 grid max-w-5xl place-items-center gap-6 md:grid-cols-3">
          {PILLARS.map((pillar, i) => (
            <Card key={i} {...pillar} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Card({
  icon: Icon,
  title,
  desc,
  img,
  index,
  linkText,
  linkUrl,
}: {
  icon: typeof Beer;
  title: string;
  desc: string;
  img: string;
  index: number;
  LinkText: string;
  LinkUrl: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-50, 50], [5, -5]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-50, 50], [-5, 5]), { stiffness: 200, damping: 20 });

  const handleMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.9, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="group glass relative overflow-hidden rounded-2xl p-8"
      >
        <div className="pointer-events-none absolute inset-0 opacity-[0.12] transition-opacity duration-700 group-hover:opacity-20">
          <img src={img} alt={title} className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908]/90 via-[#0a0908]/50 to-transparent" />

        <div className="relative z-10 flex h-full flex-col">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-gold-400/20 bg-gold-400/[0.06]">
            <Icon className="h-6 w-6 text-gold-300" strokeWidth={1.5} />
          </div>
          <h3 className="font-display text-2xl font-semibold text-stone-50">
            {title}
          </h3>
          <p className="mt-3 font-sans text-sm font-light leading-relaxed text-stone-400">
            {desc}
          </p>
          <div className="mt-6 h-px w-full bg-gradient-to-r from-gold-400/30 via-gold-400/10 to-transparent" />
          <p className="mt-3 font-sans text-sm font-light leading-relaxed text-stone-400">
          {desc}
        </p>
        <div className="mt-6 h-px w-full bg-gradient-to-r from-gold-400/30 via-gold-400/10 to-transparent" />
        <div className="mt-4">
          <a 
            href={linkUrl} 
            className="group inline-flex items-center text-sm font-semibold tracking-wide text-amber-500 hover:text-amber-400 transition-colors uppercase"
          >
            {linkText}
            <svg 
              className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>

      </div>
    </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function SectionHeader({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="text-center">
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="font-sans text-[0.65rem] uppercase tracking-[0.45em] text-gold-300/70"
      >
        {kicker}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="mt-5 font-display text-4xl font-semibold leading-tight text-stone-50 sm:text-5xl md:text-6xl"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mx-auto mt-4 max-w-md font-sans text-sm font-light text-stone-400"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
