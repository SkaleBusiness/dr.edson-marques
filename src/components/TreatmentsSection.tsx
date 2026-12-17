import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  KineticHeadline,
  OrbitalField,
  SpotlightCard,
} from './FuturisticMotion';
import { CtaLocation, trackWhatsAppClick, WHATSAPP_URL } from '../utils/analytics';

interface TreatmentItem {
  number: string;
  title: string;
  description: string;
  ctaLocation: CtaLocation;
  icon: React.ReactNode;
}

const TREATMENTS: TreatmentItem[] = [
  {
    number: '01',
    title: 'Fertilização in Vitro (FIV)',
    description:
      'Uma técnica de reprodução assistida que permite realizar a fecundação em laboratório, com indicação definida a partir da avaliação médica.',
    ctaLocation: 'tratamento_fiv',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7 text-[#194C65]" aria-hidden="true">
        <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="16" cy="16" r="5" stroke="#9EC6E8" strokeWidth="1.25" />
        <circle cx="16" cy="16" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Congelamento de óvulos',
    description:
      'Uma possibilidade para mulheres que desejam planejar sua fertilidade e preservar opções reprodutivas futuras.',
    ctaLocation: 'tratamento_congelamento',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7 text-[#194C65]" aria-hidden="true">
        <path
          d="M16 4V28M5.6 10L26.4 22M26.4 10L5.6 22"
          stroke="#9EC6E8"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="16" cy="16" r="4.5" fill="#FAF7F2" stroke="currentColor" strokeWidth="1.25" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Investigação e tratamento da infertilidade',
    description:
      'Uma avaliação criteriosa dos fatores femininos e masculinos que podem dificultar a gravidez, orientando as possibilidades de cuidado.',
    ctaLocation: 'tratamento_infertilidade',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7 text-[#194C65]" aria-hidden="true">
        <circle cx="12.5" cy="16" r="6.5" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="19.5" cy="16" r="6.5" stroke="#D0C5A7" strokeWidth="1.25" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Investigação de perdas gestacionais recorrentes',
    description:
      'Uma abordagem individualizada para compreender possíveis fatores associados a perdas gestacionais e orientar os próximos passos.',
    ctaLocation: 'tratamento_perdas',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7 text-[#194C65]" aria-hidden="true">
        <path
          d="M6 19.5C9.5 14 13.5 14 16 17C18.5 20 22.5 20 26 12.5"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <circle cx="16" cy="17" r="10.5" stroke="#9EC6E8" strokeWidth="1.15" strokeDasharray="3 4" />
      </svg>
    ),
  },
];

export function TreatmentsSection() {
  return (
    <section
      id="tratamentos"
      className="relative bg-gradient-to-b from-[#EDF4FA] via-[#E7F1F9] to-[#E2EDF7] py-18 sm:py-24 border-t border-[#9EC6E8]/45 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-precision-grid-light opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-8 w-[380px] h-[380px] rounded-full bg-radial from-[#9EC6E8]/35 via-transparent to-transparent blur-3xl animate-ambient-float"
      />
      <OrbitalField
        tone="light"
        className="absolute -top-24 -right-24 w-[460px] h-[460px] opacity-60"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 mb-4"
          >
            <span className="h-[1.5px] w-8 bg-gradient-to-r from-[#194C65] to-[#9EC6E8]" aria-hidden="true" />
            <p className="text-[12px] font-medium tracking-[0.14em] text-[#194C65] uppercase">
              Áreas de Atuação
            </p>
          </motion.div>

          <KineticHeadline
            as="h2"
            variant="light-bg"
            text="Possibilidades de cuidado para cada momento da sua vida."
            highlight="cada momento da sua vida."
            className="font-serif text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15] font-medium text-[#0D303A] text-balance"
          />
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 text-[15px] sm:text-[16px] leading-[1.68] text-[#0D303A]/82"
          >
            Conheça algumas das áreas de atuação do Dr. Edson Marques em Reprodução Humana.
          </motion.p>
        </div>

        {/* 2x2 Futuristic Spotlight Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {TREATMENTS.map((item, idx) => (
            <SpotlightCard
              key={item.number}
              tone="light"
              delay={idx * 0.07}
              className="bg-[#FAF7F2]/92 backdrop-blur-md border border-[#194C65]/18 hover:border-[#194C65]/50 rounded-xl p-7 sm:p-9 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#EDF4FA] to-[#DCEAF6] border border-[#9EC6E8]/70 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
                    {item.icon}
                  </div>
                  <span className="font-serif text-[16px] font-medium tracking-[0.12em] text-[#194C65]/75 tabular-nums">
                    {item.number}
                  </span>
                </div>

                <h3 className="font-serif text-[24px] sm:text-[26px] leading-[1.2] font-medium text-[#0D303A] group-hover:text-[#194C65] transition-colors duration-200">
                  {item.title}
                </h3>

                <p className="mt-3.5 text-[14.5px] sm:text-[15px] leading-[1.68] text-[#0D303A]/80">
                  {item.description}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#D0C5A7]/65 flex items-center justify-between">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick(item.ctaLocation)}
                  className="inline-flex items-center gap-2 text-[12.5px] font-semibold tracking-[0.08em] text-[#194C65] hover:text-[#0D303A] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#194C65] py-1"
                >
                  <span>SAIBA MAIS E AGENDE</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <span
                  aria-hidden="true"
                  className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#9EC6E8] opacity-60 group-hover:w-16 group-hover:opacity-100 transition-all duration-300"
                />
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
