import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const HERO_IMG =
  'https://images.pexels.com/photos/5858067/pexels-photo-5858067.jpeg?auto=compress&cs=tinysrgb&w=1920';

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.6, 0.9]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-25%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const scrollToMenu = () =>
    document.getElementById('carta')?.scrollIntoView({ behavior: 'smooth' });
  const scrollToReserve = () =>
    document.getElementById('reserva')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Cerveza tirándose en The Kahú"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#0a0908]"
      />
      <div className="absolute inset-0 grain opacity-[0.05] mix-blend-overlay" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1.2 }}
          className="mb-6 font-sans text-[0.65rem] uppercase tracking-[0.45em] text-gold-300/70"
        >
          Bellavista · Huelva
        </motion.span>

        <h1
          className="font-display whitespace-nowrap font-semibold italic leading-none text-stone-50"
          style={{ fontSize: 'clamp(3rem, 13vw, 10rem)' }}
        >
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block"
          >
            The Kahú
          </motion.span>
        </h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="hairline mt-8 h-px w-40 origin-center"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-8 max-w-md font-sans text-sm font-light leading-relaxed text-stone-300/90 sm:text-base"
        >
          Cervecería de culto. 12 variedades de croquetas. Copas premium.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="mt-12 flex flex-col gap-3 sm:flex-row sm:gap-4"
        >
          <HeroButton onClick={scrollToMenu} variant="primary">
            Ver la Carta
          </HeroButton>
          <HeroButton onClick={scrollToReserve} variant="ghost">
            Reserva tu mesa
          </HeroButton>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1.2 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 justify-center rounded-full border border-stone-400/20 p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            className="h-2 w-1 rounded-full bg-gold-300/70"
          />
        </div>
      </motion.div>
    </section>
  );
}

function HeroButton({
  children,
  onClick,
  variant,
}: {
  children: React.ReactNode;
  onClick: () => void;
  variant: 'primary' | 'ghost';
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={
        variant === 'primary'
          ? 'rounded-full border border-gold-400/40 bg-gold-400/10 px-8 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-gold-100 backdrop-blur-md transition-colors hover:bg-gold-400/20 hover:text-gold-50'
          : 'rounded-full border border-stone-400/20 bg-white/[0.03] px-8 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-stone-300 backdrop-blur-md transition-colors hover:border-gold-300/30 hover:text-gold-100'
      }
    >
      {children}
    </motion.button>
  );
}
