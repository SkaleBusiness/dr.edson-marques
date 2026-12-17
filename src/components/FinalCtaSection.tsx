import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from './BrandMark';
import { KineticHeadline, OrbitalField } from './FuturisticMotion';
import { trackWhatsAppClick, WHATSAPP_URL } from '../utils/analytics';

export function FinalCtaSection() {
  return (
    <section className="relative bg-gradient-to-br from-[#194C65] via-[#11394A] to-[#082129] py-22 sm:py-28 overflow-hidden border-t border-[#9EC6E8]/25">
      {/* Fine dark precision grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-precision-grid-dark opacity-70"
      />

      {/* Ambient radial light depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[340px] rounded-full bg-radial from-[#9EC6E8]/18 via-[#194C65]/10 to-transparent blur-3xl animate-ambient-float"
      />

      {/* Dual counter-rotating orbital precision geometry */}
      <OrbitalField
        tone="dark"
        className="absolute -top-32 -right-24 w-[460px] h-[460px] opacity-85"
      />
      <OrbitalField
        tone="dark"
        className="absolute -bottom-36 -left-24 w-[420px] h-[420px] opacity-65"
      />

      <div className="relative max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-3 mb-5"
        >
          <span className="h-[1px] w-7 bg-[#D0C5A7]/70" aria-hidden="true" />
          <p className="text-[11.5px] font-medium tracking-[0.16em] text-[#9EC6E8] uppercase">
            Atendimento Particular · Rio Verde
          </p>
          <span className="h-[1px] w-7 bg-[#D0C5A7]/70" aria-hidden="true" />
        </motion.div>

        <KineticHeadline
          as="h2"
          variant="dark-bg"
          text="Cada história merece ser ouvida. Cada possibilidade merece ser compreendida."
          highlight="merece ser compreendida."
          className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.14] font-medium text-[#FAF7F2] tracking-[0.005em] text-balance mx-auto"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 text-[15.5px] sm:text-[17px] leading-[1.68] text-[#EAE5DB]/90 max-w-xl mx-auto"
        >
          Agende uma consulta e tenha uma orientação individualizada sobre sua saúde reprodutiva.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-col items-center"
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('cta_final')}
            className="btn-sheen group inline-flex items-center justify-center gap-3 px-8 py-4 text-[13px] sm:text-[14px] font-semibold tracking-[0.06em] text-[#0D303A] bg-[#FAF7F2] hover:bg-[#EAE5DB] rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9EC6E8] min-h-[50px]"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#194C65]" />
            <span>AGENDAR CONSULTA PELO WHATSAPP</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </a>

          <p className="mt-5 text-[13px] tracking-[0.08em] text-[#9EC6E8]/90">
            Dr. Edson Marques <span className="mx-2 text-[#D0C5A7]/70" aria-hidden="true">|</span> Rio Verde — Goiás
          </p>
        </motion.div>
      </div>
    </section>
  );
}
