import { motion } from 'motion/react';
import { ArrowRight, ClipboardList } from 'lucide-react';
import {
  EditorialImageFrame,
  KineticHeadline,
  OrbitalField,
} from './FuturisticMotion';
import { trackWhatsAppClick, WHATSAPP_URL } from '../utils/analytics';

const INDICATIONS_PHOTO = '/assets/aistudio/IWAT1071_pp__1__4b3f373b.jpg';

const INDICATIONS = [
  {
    number: '01',
    title: 'Tentativas de gravidez sem o resultado esperado',
    description:
      'Para mulheres ou casais que buscam compreender o tempo adequado para investigar a fertilidade e avaliar possíveis fatores associados.',
  },
  {
    number: '02',
    title: 'Planejamento e preservação da fertilidade',
    description:
      'Para mulheres que desejam conhecer sua reserva ovariana e avaliar alternativas como o congelamento de óvulos para projetos futuros.',
  },
  {
    number: '03',
    title: 'Fatores femininos ou masculinos já identificados',
    description:
      'Casos envolvendo alterações ovulatórias, endometriose, alterações tubárias, baixa reserva ovariana ou alterações seminais.',
  },
  {
    number: '04',
    title: 'Histórico de perdas gestacionais recorrentes',
    description:
      'Avaliação cuidadosa e direcionada para investigar causas possíveis e orientar o acompanhamento clínico.',
  },
] as const;

export function IndicationsSection() {
  return (
    <section
      id="indicacoes"
      className="relative bg-gradient-to-b from-[#EAE5DB] via-[#EDE8DF] to-[#E5DFD3] py-18 sm:py-24 border-t border-[#D0C5A7]/60 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-precision-grid-light opacity-55"
      />
      <OrbitalField
        tone="light"
        className="absolute -bottom-36 -left-32 w-[480px] h-[480px] opacity-65"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Photo 4 — Dr. Edson Marques in navy blazer reviewing records */}
          <div className="lg:col-span-5 flex order-2 lg:order-1">
            <EditorialImageFrame
              src={INDICATIONS_PHOTO}
              alt="Dr. Edson Marques analisando prontuário médico para orientação reprodutiva"
              tone="light"
              className="w-full min-h-[380px] sm:min-h-[480px]"
              fallback={
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#FAF7F2] to-[#EDF4FA]">
                  <ClipboardList className="w-10 h-10 text-[#194C65]/45 mb-3" strokeWidth={1.3} />
                  <p className="font-serif text-xl text-[#0D303A]">Orientação Médica</p>
                  <p className="text-xs text-[#194C65] mt-1">Análise individualizada de cada caso</p>
                </div>
              }
            />
          </div>

          {/* Right Column: Situations & Indications with Kinetic Interactive Rows */}
          <div className="lg:col-span-7 flex flex-col justify-center order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="h-[1.5px] w-8 bg-gradient-to-r from-[#194C65] to-[#D0C5A7]" aria-hidden="true" />
              <p className="text-[12px] font-medium tracking-[0.14em] text-[#194C65] uppercase">
                Quando Procurar Orientação
              </p>
            </motion.div>

            <KineticHeadline
              as="h2"
              variant="light-bg"
              text="Momentos em que uma avaliação especializada traz clareza."
              highlight="traz clareza."
              className="font-serif text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15] font-medium text-[#0D303A] text-balance"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 text-[15px] sm:text-[16px] leading-[1.68] text-[#0D303A]/82"
            >
              Buscar informação médica no momento certo permite entender o cenário reprodutivo com
              serenidade e evitar atrasos desnecessários.
            </motion.p>

            <div className="mt-8 space-y-3">
              {INDICATIONS.map((item, idx) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ x: 4 }}
                  className="group p-4 sm:p-5 rounded-xl bg-[#FAF7F2]/75 hover:bg-[#FAF7F2] border border-[#194C65]/12 hover:border-[#194C65]/35 backdrop-blur-xs transition-all duration-200 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline shadow-2xs hover:shadow-sm"
                >
                  <span className="sm:col-span-1 text-[13px] font-semibold tracking-[0.12em] text-[#194C65] group-hover:text-[#0D303A] tabular-nums transition-colors">
                    {item.number}
                  </span>
                  <div className="sm:col-span-11">
                    <h3 className="font-serif text-[20px] font-medium text-[#0D303A] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.62] text-[#0D303A]/78">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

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
                onClick={() => trackWhatsAppClick('indicacoes')}
                className="btn-sheen group inline-flex items-center justify-center gap-3 px-7 py-4 text-[13px] font-semibold tracking-[0.06em] text-white bg-gradient-to-r from-[#194C65] to-[#0D303A] hover:from-[#0D303A] hover:to-[#194C65] rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#194C65] min-h-[48px]"
              >
                <span>CONVERSAR SOBRE O MEU CASO</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
