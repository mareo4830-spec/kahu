import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { SectionHeader } from './Menu';

const REVIEWS = [
  {
    text: 'Servicio excelente. Diana y Elena sois geniales.',
    author: 'Cliente verificado',
  },
  {
    text: 'Música que invita al recuerdo y a buena compañía para charlar y reír.',
    author: 'Reseña Google',
  },
  {
    text: 'The most delightful service, loads of drinks options.',
    author: 'Tripadvisor',
  },
  {
    text: 'Las mejores croquetas de Bellavista, sin discusión. Volveré.',
    author: 'Local Guide',
  },
  {
    text: 'Ambiente cuidado, tirada impecable. Un sitio que se nota que se quiere.',
    author: 'Reseña Google',
  },
];

export default function Reviews() {
  const loop = [...REVIEWS, ...REVIEWS];

  return (
    <section className="relative overflow-hidden bg-[#0c0a09] py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          kicker="Wall of Fame"
          title="Lo que dice la gente"
          subtitle="Más de 260 reseñas no mienten. Esto es The Kahú."
        />
      </div>

      <div className="marquee-mask relative mt-16 flex overflow-hidden">
        <motion.div
          className="flex shrink-0 gap-6 pr-6"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        >
          {loop.map((review, i) => (
            <ReviewCard key={i} {...review} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ReviewCard({ text, author }: { text: string; author: string }) {
  return (
    <div className="glass relative w-[340px] shrink-0 rounded-2xl p-8 sm:w-[400px]">
      <Quote className="mb-4 h-7 w-7 text-gold-300/30" />
      <p className="font-display text-lg font-medium italic leading-relaxed text-stone-200">
        "{text}"
      </p>
      <div className="mt-6 flex items-center justify-between">
        <span className="font-sans text-[0.65rem] uppercase tracking-[0.25em] text-stone-500">
          {author}
        </span>
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className="h-3 w-3 fill-gold-300 text-gold-300"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
