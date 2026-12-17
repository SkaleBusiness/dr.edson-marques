import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { KineticHeadline, SpotlightCard } from './FuturisticMotion';
import { trackWhatsAppClick, WHATSAPP_URL } from '../utils/analytics';

const STEPS = [
  {
    number: '01',
    title: 'Consulta e escuta',
    description: 'Entendimento da história e dos objetivos reprodutivos.',
  },
  {
    number: '02',
    title: 'Investigação',
    description: 'Avaliação clínica e exames quando indicados.',
  },
  {
    number: '03',
    title: 'Orientação individualizada',
    description: 'Definição dos próximos passos de acordo com os achados.',
  },
] as const;

const FAQ_ITEMS = [
  {
    question: 'Toda pessoa ou casal que procura um especialista precisa fazer FIV?',
    answer:
      'Não. A Fertilização in Vitro é apenas uma das possibilidades dentro da Reprodução Humana. A indicação de qualquer técnica ou acompanhamento depende da avaliação clínica e dos exames de cada caso.',
  },
  {
    question: 'Já preciso levar exames prontos na primeira consulta?',
    answer:
      'Caso possua exames anteriores, é muito útil levá-los para análise do histórico. Porém, se ainda não realizou investigação prévia, os exames necessários serão orientados de forma individualizada após a consulta.',
  },
  {
    question: 'O parceiro ou parceira deve participar da primeira avaliação?',
    answer:
      'Quando se trata de um projeto reprodutivo de casal, a participação conjunta contribui para uma escuta mais completa da história clínica e facilita o planejamento dos passos seguintes.',
  },
  {
    question: 'Quem pensa em congelar óvulos também pode agendar avaliação?',
    answer:
      'Sim. A consulta de planejamento reprodutivo permite avaliar a reserva ovariana, esclarecer dúvidas sobre o momento adequado e compreender como funciona o processo de preservação da fertilidade.',
  },
  {
    question: 'Como funciona o agendamento das consultas em Rio Verde?',
    answer:
      'Os atendimentos são realizados mediante agendamento prévio particular pelo WhatsApp oficial, com orientações sobre horários disponíveis e preparo para a consulta.',
  },
] as const;

export function FirstStepSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="primeiro-passo"
      className="relative bg-gradient-to-b from-[#EAE5DB] via-[#EDE8DE] to-[#E6E0D4] py-18 sm:py-24 border-t border-[#D0C5A7]/60 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-precision-grid-light opacity-55"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 mb-4"
          >
            <span className="h-[1.5px] w-8 bg-gradient-to-r from-[#194C65] to-[#9EC6E8]" aria-hidden="true" />
            <p className="text-[12px] font-medium tracking-[0.14em] text-[#194C65] uppercase">
              Jornada de Atendimento
            </p>
          </motion.div>

          <KineticHeadline
            as="h2"
            variant="light-bg"
            text="O primeiro passo não precisa ser uma decisão sobre o tratamento."
            className="font-serif text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.14] font-medium text-[#0D303A] text-balance"
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 font-serif italic text-[22px] sm:text-[26px] text-shimmer-petrol leading-snug"
          >
            Pode ser simplesmente compreender melhor o seu caso.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-[15px] sm:text-[16px] leading-[1.7] text-[#0D303A]/85 max-w-2xl"
          >
            Uma consulta permite avaliar o histórico reprodutivo, esclarecer dúvidas e identificar
            quais exames ou possibilidades de tratamento podem ser adequados para cada situação.
          </motion.p>
        </div>

        {/* Three Horizontal Steps connected by a kinetic luminous line */}
        <div className="relative mt-14">
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:block absolute top-11 left-12 right-12 h-[1.5px] origin-left bg-gradient-to-r from-[#194C65]/40 via-[#9EC6E8] to-[#D0C5A7]"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {STEPS.map((step, idx) => (
              <SpotlightCard
                key={step.number}
                tone="light"
                delay={idx * 0.1}
                className="p-7 rounded-xl bg-[#FAF7F2]/95 border border-[#D0C5A7]/75 hover:border-[#194C65]/45 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-gradient-to-br from-[#194C65] to-[#0D303A] text-[#FAF7F2] font-serif text-[20px] font-medium leading-none tabular-nums shadow-xs">
                      {step.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-[1px] w-10 bg-gradient-to-r from-[#D0C5A7] to-transparent"
                    />
                  </div>
                  <h3 className="mt-5 font-serif text-[22px] font-medium text-[#0D303A] leading-snug">
                    {step.number} — {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] sm:text-[15px] leading-[1.65] text-[#0D303A]/80">
                    {step.description}
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 pt-2"
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('primeiro_passo')}
            className="btn-sheen group inline-flex items-center justify-center gap-3 px-7 py-4 text-[13px] font-semibold tracking-[0.06em] text-white bg-gradient-to-r from-[#194C65] to-[#0D303A] hover:from-[#0D303A] hover:to-[#194C65] rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#194C65] min-h-[48px]"
          >
            <span>QUERO DAR O PRIMEIRO PASSO</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </motion.div>

        {/* Ethical Patient FAQ Accordion with fluid AnimatePresence transitions */}
        <div className="mt-16 pt-14 border-t border-[#194C65]/18 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <p className="text-[12px] font-medium tracking-[0.14em] text-[#194C65] uppercase mb-3">
              Esclarecimentos
            </p>
            <KineticHeadline
              as="h3"
              variant="light-bg"
              text="Dúvidas frequentes antes da consulta"
              className="font-serif text-[28px] leading-[1.18] font-medium text-[#0D303A] text-balance"
            />
            <p className="mt-3 text-[14.5px] leading-[1.65] text-[#0D303A]/78">
              Informações gerais para auxiliar sua preparação antes do atendimento presencial em
              Rio Verde.
            </p>

            <div className="mt-6">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('faq')}
                className="group inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.04em] text-[#194C65] hover:text-[#0D303A] border-b border-[#194C65]/35 hover:border-[#0D303A] pb-0.5 transition-colors"
              >
                <span>Enviar uma dúvida pelo WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <motion.div
                  key={item.question}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className={`rounded-xl bg-[#FAF7F2]/95 border overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? 'border-[#194C65]/45 shadow-sm'
                      : 'border-[#D0C5A7]/70 hover:border-[#194C65]/30'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#EDF4FA]/50 transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#194C65] min-h-[56px]"
                  >
                    <span className="font-serif text-[18px] sm:text-[19px] font-medium text-[#0D303A] leading-snug">
                      {item.question}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-200 ${
                        isOpen ? 'bg-[#194C65] text-white' : 'bg-[#EDF4FA] text-[#194C65]'
                      }`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="px-6 pb-5 pt-2 text-[14.5px] sm:text-[15px] leading-[1.68] text-[#0D303A]/82 border-t border-[#EAE5DB]"
                      >
                        {item.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
