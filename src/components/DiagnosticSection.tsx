import { motion } from 'motion/react';
import { ArrowRight, Microscope } from 'lucide-react';
import {
  EditorialImageFrame,
  KineticHeadline,
  OrbitalField,
  SpotlightCard,
} from './FuturisticMotion';
import { trackWhatsAppClick, WHATSAPP_URL } from '../utils/analytics';

const DIAGNOSTIC_PHOTO = '/assets/aistudio/IWAT1018__1__01ca2ad2.jpg';

const DIAGNOSTIC_AXES = [
  {
    number: '01',
    title: 'Avaliação da reserva ovariana e função hormonal',
    detail: 'Análise clínica, laboratorial e ultrassonográfica voltada ao planejamento reprodutivo.',
  },
  {
    number: '02',
    title: 'Estudo anatômico uterino e tubário',
    detail: 'Interpretação detalhada de exames de imagem para identificar fatores estruturais.',
  },
  {
    number: '03',
    title: 'Investigação do fator masculino',
    detail: 'Avaliação conjunta para que o cuidado considere integralmente o casal ou projeto parental.',
  },
] as const;

export function DiagnosticSection() {
  return (
    <section
      id="diagnostico"
      className="relative bg-gradient-to-br from-[#09242C] via-[#0D303A] to-[#194C65] py-18 sm:py-24 overflow-hidden border-t border-[#9EC6E8]/25"
    >
      {/* Fine luminous precision grid for biotech/diagnostic depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-precision-grid-dark opacity-70"
      />

      {/* Ambient luminous depth orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-1/4 w-[420px] h-[420px] rounded-full bg-radial from-[#9EC6E8]/18 via-transparent to-transparent blur-3xl animate-ambient-float"
      />
      <OrbitalField
        tone="dark"
        className="absolute -bottom-28 -left-24 w-[540px] h-[540px] opacity-85"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Clinical Reasoning & Luminous Glass Axes */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="h-[1.5px] w-8 bg-gradient-to-r from-[#D0C5A7] to-[#9EC6E8]" aria-hidden="true" />
              <p className="text-[12px] font-medium tracking-[0.14em] text-[#9EC6E8] uppercase">
                Precisão Diagnóstica
              </p>
            </motion.div>

            <KineticHeadline
              as="h2"
              variant="dark-bg"
              text="Antes de definir qualquer tratamento, é preciso compreender o diagnóstico."
              highlight="compreender o diagnóstico."
              className="font-serif text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15] font-medium text-[#FAF7F2] text-balance tracking-[0.005em]"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 text-[15px] sm:text-[16px] leading-[1.72] text-[#EAE5DB]/90"
            >
              Cada exame é interpretado dentro do contexto clínico individual. Mais do que laudos
              isolados, a leitura criteriosa de imagens e parâmetros hormonais permite alinhar
              condutas proporcionais e transparentes.
            </motion.p>

            <div className="mt-8 space-y-3.5">
              {DIAGNOSTIC_AXES.map((axis, idx) => (
                <SpotlightCard
                  key={axis.title}
                  tone="dark"
                  delay={idx * 0.08}
                  className="p-4 sm:p-5 rounded-xl bg-white/[0.045] hover:bg-white/[0.08] border border-[#9EC6E8]/20 hover:border-[#9EC6E8]/50 backdrop-blur-md transition-all duration-300"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="text-[12px] font-semibold tracking-[0.14em] text-[#9EC6E8] tabular-nums pt-1 shrink-0">
                      {axis.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-[19px] font-medium text-[#FAF7F2] leading-snug">
                        {axis.title}
                      </h3>
                      <p className="mt-1 text-[14px] leading-[1.6] text-[#EAE5DB]/80">
                        {axis.detail}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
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
                onClick={() => trackWhatsAppClick('diagnostico')}
                className="btn-sheen group inline-flex items-center justify-center gap-3 px-7 py-4 text-[13px] font-semibold tracking-[0.06em] text-[#0D303A] bg-[#FAF7F2] hover:bg-[#EAE5DB] rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9EC6E8] min-h-[48px]"
              >
                <span>AGENDAR AVALIAÇÃO DIAGNÓSTICA</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Landscape Photo 5 in Precision Optical Frame */}
          <div className="lg:col-span-6">
            <EditorialImageFrame
              src={DIAGNOSTIC_PHOTO}
              alt="Dr. Edson Marques analisando exame de imagem reprodutiva em consultório"
              tone="dark"
              imgClassName="object-cover object-center"
              caption="Avaliação clínica e interpretação diagnóstica por imagem"
              className="aspect-[3/2] w-full"
              fallback={
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0D303A] to-[#194C65]">
                  <Microscope className="w-10 h-10 text-[#9EC6E8]/70 mb-3" strokeWidth={1.3} />
                  <p className="font-serif text-xl text-[#FAF7F2]">Análise de Exames</p>
                  <p className="text-xs text-[#9EC6E8] mt-1">Investigação clínica e por imagem</p>
                </div>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
