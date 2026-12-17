import { motion } from 'motion/react';
import { ArrowRight, UserRound } from 'lucide-react';
import {
  EditorialImageFrame,
  KineticHeadline,
  OrbitalField,
} from './FuturisticMotion';
import { trackWhatsAppClick, WHATSAPP_URL } from '../utils/analytics';

const HERO_IMAGE = '/assets/aistudio/IWAT1036_pp__1__60242081.jpg';

export function HeroSection() {
  return (
    <section
      id="topo"
      className="relative bg-gradient-to-br from-[#FAF7F2] via-[#F2EDE3] to-[#E5F0F9] pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24 overflow-hidden border-b border-[#D0C5A7]/50"
    >
      {/* Subtle architectural precision coordinate grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-precision-grid-light opacity-70"
      />

      {/* Ambient luminous depth glows in sky-blue & gold-sand */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-radial from-[#9EC6E8]/28 via-[#9EC6E8]/8 to-transparent blur-3xl animate-ambient-float"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-1/4 w-[380px] h-[380px] rounded-full bg-radial from-[#D0C5A7]/30 via-[#D0C5A7]/8 to-transparent blur-3xl animate-ambient-float"
      />

      {/* Rotating cellular & orbital precision geometry */}
      <OrbitalField
        tone="light"
        className="absolute -top-28 -right-24 w-[560px] h-[560px] opacity-85"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Kinetic Copy & Luminous Primary Conversion CTA */}
          <div className="lg:col-span-7 flex flex-col justify-center order-1">
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 mb-5"
            >
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="h-[1.5px] w-9 origin-left bg-gradient-to-r from-[#194C65] to-[#D0C5A7]"
                aria-hidden="true"
              />
              <p className="text-[11px] sm:text-[12px] font-medium tracking-[0.16em] text-[#194C65] uppercase">
                DR. EDSON MARQUES <span className="mx-1.5 text-[#D0C5A7]" aria-hidden="true">|</span> REPRODUÇÃO HUMANA
              </p>
            </motion.div>

            <KineticHeadline
              as="h1"
              immediate
              variant="light-bg"
              text="Seu sonho de ter filhos merece um cuidado que compreenda toda a sua história."
              highlight="toda a sua história."
              highlightClassName="text-[#2E7AA3] italic"
              className="font-serif text-[clamp(2.15rem,3.9vw,3.45rem)] leading-[1.1] font-medium text-[#0D303A] tracking-[-0.015em] text-balance max-w-2xl"
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 sm:mt-6 text-[15.5px] sm:text-[17px] leading-[1.68] text-[#0D303A]/85 max-w-xl"
            >
              Reprodução Humana e Fertilização in Vitro em Rio Verde, Goiás. Avaliação individualizada,
              conhecimento científico e acompanhamento próximo em cada etapa.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-col items-start gap-3.5"
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('hero')}
                className="btn-sheen group inline-flex items-center justify-center gap-3 px-7 py-4 text-[13px] sm:text-[14px] font-semibold tracking-[0.06em] text-white bg-gradient-to-r from-[#194C65] via-[#133D4E] to-[#0D303A] hover:from-[#0D303A] hover:to-[#194C65] rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#194C65] min-h-[48px]"
              >
                <span>AGENDAR MINHA CONSULTA</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <p className="text-[13px] text-[#194C65]/85 tracking-[0.015em] font-medium">
                Atendimento em Rio Verde para pacientes de Goiás e região.
              </p>
            </motion.div>
          </div>

          {/* Right Column: First Uploaded Photo of Dr. Edson Marques in Precision Optical Frame */}
          <div className="lg:col-span-5 order-2 flex">
            <EditorialImageFrame
              src={HERO_IMAGE}
              alt="Dr. Edson Marques, especialista em Reprodução Humana em Rio Verde, Goiás"
              eager
              tone="light"
              caption="Dr. Edson Marques · CRM-GO 20242"
              className="w-full min-h-[390px] sm:min-h-[470px] lg:min-h-[550px]"
              fallback={
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EAE5DB] to-[#EDF4FA]">
                  <UserRound className="w-12 h-12 text-[#194C65]/40 mb-3" strokeWidth={1.25} />
                  <p className="font-serif text-xl text-[#0D303A]">Dr. Edson Marques</p>
                  <p className="text-xs text-[#194C65] mt-1">CRM-GO 20242</p>
                </div>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
