import { motion } from 'motion/react';
import { ArrowRight, UserRound } from 'lucide-react';
import {
  EditorialImageFrame,
  KineticHeadline,
  SpotlightCard,
} from './FuturisticMotion';
import { trackWhatsAppClick, WHATSAPP_URL } from '../utils/analytics';

const ABOUT_IMAGE = '/assets/aistudio/IWAT1021_pp__2__aa8b25df.jpg';

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="relative bg-[#FAF7F2] py-18 sm:py-24 border-t border-[#D0C5A7]/50 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 w-[420px] h-[420px] rounded-full bg-radial from-[#D0C5A7]/25 via-transparent to-transparent blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Photo 3 — Dr. Edson Marques seated at desk in Optical Frame */}
          <div className="lg:col-span-5 flex">
            <EditorialImageFrame
              src={ABOUT_IMAGE}
              alt="Dr. Edson Marques em seu consultório de Reprodução Humana"
              tone="light"
              className="w-full min-h-[380px] sm:min-h-[460px] lg:min-h-[540px]"
              fallback={
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EAE5DB] to-[#EDF4FA]">
                  <UserRound className="w-12 h-12 text-[#194C65]/40 mb-3" strokeWidth={1.25} />
                  <p className="font-serif text-xl text-[#0D303A]">Dr. Edson Marques</p>
                  <p className="text-xs text-[#194C65] mt-1">CRM-GO 20242</p>
                </div>
              }
            />
          </div>

          {/* Right Column: First-Person Editorial Text & Interactive Credential Plaque */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="h-[1.5px] w-8 bg-gradient-to-r from-[#D0C5A7] to-[#194C65]" aria-hidden="true" />
              <p className="text-[12px] font-medium tracking-[0.14em] text-[#194C65] uppercase">
                Sobre o Especialista
              </p>
            </motion.div>

            <KineticHeadline
              as="h2"
              variant="light-bg"
              text="Conhecimento científico, experiência clínica e atenção a cada história."
              highlight="atenção a cada história."
              className="font-serif text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15] font-medium text-[#0D303A] text-balance"
            />

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 space-y-4 text-[15px] sm:text-[16px] leading-[1.74] text-[#0D303A]/85"
            >
              <p>
                Acredito que a Reprodução Humana exige mais do que conhecimento técnico. Exige
                compreender pessoas, ouvir histórias e tomar decisões com responsabilidade.
              </p>
              <p>
                Minha atuação é voltada à investigação da infertilidade, à Fertilização in Vitro e ao
                acompanhamento individualizado de pacientes e casais que buscam orientação sobre suas
                possibilidades reprodutivas.
              </p>
              <p>
                Cada avaliação é conduzida com critérios médicos e respeito às particularidades de quem
                confia sua história aos meus cuidados.
              </p>
            </motion.div>

            <SpotlightCard
              tone="light"
              delay={0.18}
              className="mt-8 p-5 sm:p-6 rounded-xl bg-gradient-to-r from-[#EAE5DB]/80 via-[#F2EDE3]/80 to-[#EDF4FA]/80 border border-[#D0C5A7]/80 shadow-xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="font-serif text-[22px] font-medium text-[#0D303A] leading-tight">
                    Dr. Edson Marques
                  </p>
                  <p className="mt-1 text-[13px] font-medium tracking-[0.1em] text-[#194C65] tabular-nums">
                    CRM-GO 20242
                  </p>
                </div>
                <p className="text-[13.5px] font-medium text-[#0D303A]/75 sm:text-right">
                  Rio Verde — Goiás
                </p>
              </div>
            </SpotlightCard>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8"
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('sobre')}
                className="btn-sheen group inline-flex items-center justify-center gap-3 px-7 py-4 text-[13px] font-semibold tracking-[0.06em] text-white bg-gradient-to-r from-[#194C65] to-[#0D303A] hover:from-[#0D303A] hover:to-[#194C65] rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#194C65] min-h-[48px]"
              >
                <span>AGENDAR CONSULTA COM O DR. EDSON</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
