import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Heart, Users, Rainbow, ArrowUpRight } from 'lucide-react';

const PHONE = '609 12 45 17';
const PHONE_HREF = 'tel:+34609124517';

export default function Footer() {
  return (
    <footer id="reserva" className="relative overflow-hidden bg-[#0a0908] pt-28">
      <div className="absolute -bottom-40 left-1/2 h-96 w-[600px] -translate-x-1/2 rounded-full bg-gold-400/[0.06] blur-[140px]" />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-sans text-[0.65rem] uppercase tracking-[0.45em] text-gold-300/70"
        >
          Visítanos
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 font-display text-4xl font-semibold leading-tight text-stone-50 sm:text-5xl md:text-6xl"
        >
          Te esperamos en Bellavista
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mt-6 flex items-center justify-center gap-2 font-sans text-sm text-stone-400"
        >
          <MapPin className="h-4 w-4 text-gold-300" />
          C. Odón Betanzos, 21122 Bellavista, Huelva
        </motion.div>

        <motion.a
          href={PHONE_HREF}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="group relative mt-12 inline-flex items-center gap-4 overflow-hidden rounded-full border border-gold-400/30 bg-gold-400/[0.08] px-10 py-6 font-display text-2xl font-semibold text-gold-100 backdrop-blur-md transition-colors hover:bg-gold-400/15 hover:text-gold-50 sm:px-14 sm:py-7 sm:text-3xl"
        >
          <Phone className="relative h-6 w-6" strokeWidth={1.5} />
          <span className="relative">{PHONE}</span>
          <ArrowUpRight className="relative h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </motion.a>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-4"
        >
          <Badge icon={Users} label="Apto para familias" />
          <Badge icon={Rainbow} label="Amigables con la comunidad LGBTQ+" />
          <Badge icon={Clock} label="Abierto desde las 20:00" />
        </motion.div>
      </div>

      <div className="relative mt-20 border-t border-gold-400/10 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <div className="flex items-center gap-2 font-sans text-[0.65rem] uppercase tracking-[0.25em] text-stone-500">
            <Heart className="h-3 w-3 fill-gold-300 text-gold-300" />
            The Kahú · Cervecería de culto
          </div>
          <div className="font-sans text-[0.65rem] uppercase tracking-[0.25em] text-stone-600">
            © {new Date().getFullYear()} · Bellavista, Huelva
          </div>
        </div>
      </div>
    </footer>
  );
}

function Badge({ icon: Icon, label }: { icon: typeof Heart; label: string }) {
  return (
    <div className="glass flex items-center gap-2 rounded-full px-5 py-3">
      <Icon className="h-4 w-4 text-gold-300" strokeWidth={1.5} />
      <span className="font-sans text-[0.65rem] font-medium uppercase tracking-[0.2em] text-stone-300">
        {label}
      </span>
    </div>
  );
}
