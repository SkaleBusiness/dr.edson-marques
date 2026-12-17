import { motion } from 'motion/react';
import { ArrowRight, Stethoscope } from 'lucide-react';
import {
  EditorialImageFrame,
  KineticHeadline,
  SpotlightCard,
} from './FuturisticMotion';
import { trackWhatsAppClick, WHATSAPP_URL } from '../utils/analytics';

const CARE_PHOTO = '/assets/aistudio/IWAT1055_pp_b3763c85.jpg';

const CARE_PILLARS = [
  {
    number: '01',
    title: 'Investigação criteriosa',
    description:
      'Avaliação da história clínica e dos fatores que podem influenciar a fertilidade.',
    icon: (
      <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 text-[#194C65]" aria-hidden="true">
        <circle cx="12.5" cy="12.5" r="7.5" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="12.5" cy="12.5" r="3" stroke="#D0C5A7" strokeWidth="1.2" />
        <path d="M18 18L24 24" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Planejamento individualizado',
    description:
      'Condutas definidas conforme as necessidades e características de cada caso.',
    icon: (
      <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 text-[#194C65]" aria-hidden="true">
        <circle cx="14" cy="14" r="9.5" stroke="currentColor" strokeWidth="1.3" />
        <path
          d="M14 4.5V9M14 19V23.5M4.5 14H9M19 14H23.5"
          stroke="#D0C5A7"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="14" cy="14" r="2.2" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Acompanhamento próximo',
    description:
      'Orientação clara e cuidado médico ao longo das etapas indicadas.',
    icon: (
      <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 text-[#194C65]" aria-hidden="true">
        <circle cx="11" cy="14" r="6.5" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="17.5" cy="14" r="6.5" stroke="#9EC6E8" strokeWidth="1.3" />
      </svg>
    ),
  },
];

export function CareSection() {
  return (
    <section
      id="acolhimento"
      className="relative bg-[#FAF7F2] py-18 sm:py-24 border-t border-[#D0C5A7]/45 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[440px] h-[440px] rounded-full bg-radial from-[#9EC6E8]/18 via-transparent to-transparent blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="h-[1.5px] w-8 bg-gradient-to-r from-[#194C65] to-[#9EC6E8]" aria-hidden="true" />
              <p className="text-[12px] font-medium tracking-[0.14em] text-[#194C65] uppercase">
                Acolhimento e Critério Médico
              </p>
            </motion.div>

            <KineticHeadline
              as="h2"
              variant="light-bg"
              text="Cada história reprodutiva é única. O cuidado também deve ser."
              highlight="O cuidado também deve ser."
              className="font-serif text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15] font-medium text-[#0D303A] text-balance"
            />

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 space-y-4 text-[15px] sm:text-[16px] leading-[1.72] text-[#0D303A]/85"
            >
              <p>
                Quando a gravidez não acontece como esperado, surgem dúvidas, expectativas e decisões
                importantes. Compreender o que pode estar acontecendo é o primeiro passo para avaliar os
                caminhos possíveis.
              </p>
              <p>
                Meu compromisso é conduzir essa investigação com atenção à história de cada paciente ou
                casal, critérios médicos individualizados e informações claras para cada decisão.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8"
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('acolhimento')}
                className="btn-sheen group inline-flex items-center gap-3 px-6 py-3.5 text-[13px] font-semibold tracking-[0.06em] text-[#194C65] hover:text-white bg-[#EDF4FA] hover:bg-[#194C65] border border-[#194C65]/30 hover:border-[#194C65] rounded-lg transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#194C65] min-h-[44px]"
              >
                <span>QUERO AGENDAR UMA AVALIAÇÃO</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Photo 2: Dr. Edson Marques operating ultrasound evaluation */}
          <div className="lg:col-span-5 flex">
            <EditorialImageFrame
              src={CARE_PHOTO}
              alt="Dr. Edson Marques realizando acompanhamento ultrassonográfico em consultório"
              tone="light"
              className="w-full min-h-[340px] sm:min-h-[420px]"
              fallback={
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EAE5DB] to-[#EDF4FA]">
                  <Stethoscope className="w-10 h-10 text-[#194C65]/45 mb-3" strokeWidth={1.3} />
                  <p className="font-serif text-xl text-[#0D303A]">Acompanhamento Clínico</p>
                  <p className="text-xs text-[#194C65] mt-1">Avaliação individualizada</p>
                </div>
              }
            />
          </div>
        </div>

        {/* Three futuristic interactive spotlight cards */}
        <div className="mt-14 pt-12 border-t border-[#D0C5A7]/65 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {CARE_PILLARS.map((pillar, idx) => (
            <SpotlightCard
              key={pillar.title}
              tone="light"
              delay={idx * 0.08}
              className="p-7 rounded-xl bg-gradient-to-br from-[#EAE5DB]/65 to-[#FAF7F2] border border-[#D0C5A7]/65 hover:border-[#194C65]/40 shadow-xs hover:shadow-md transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="w-11 h-11 rounded-lg bg-[#EDF4FA] border border-[#9EC6E8]/60 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                    {pillar.icon}
                  </div>
                  <span className="text-[11.5px] font-semibold tracking-[0.14em] text-[#194C65]/65 tabular-nums">
                    {pillar.number}
                  </span>
                </div>
                <h3 className="font-serif text-[22px] font-medium text-[#0D303A] leading-snug">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#0D303A]/80">
                  {pillar.description}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
