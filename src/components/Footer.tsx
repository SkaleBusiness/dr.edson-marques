import { ArrowUpRight, Instagram } from 'lucide-react';
import { BrandLogo } from './BrandMark';
import { trackWhatsAppClick, WHATSAPP_URL } from '../utils/analytics';

export type LegalModalType = 'privacidade' | 'institucional' | null;

const SKALE_LOGO_SRC = '/assets/aistudio/logomarca_skale_ef9afbc7.png';
const SKALE_INSTAGRAM_URL = 'https://www.instagram.com/skale.business/';

interface FooterProps {
  onOpenLegal: (type: Exclude<LegalModalType, null>) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-[#FAF7F2] border-t border-[#D0C5A7]/60 pt-14 pb-24 md:pb-12">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#D0C5A7]/50">
          <div className="md:col-span-6 space-y-3">
            <div className="inline-flex flex-col items-start">
              <BrandLogo className="h-11 sm:h-12 w-auto" />
              <p className="mt-2 text-[12px] font-medium tracking-[0.1em] text-[#194C65] tabular-nums">
                CRM-GO 20242
              </p>
            </div>

            <p className="text-[14px] text-[#0D303A]/85 leading-relaxed pt-1">
              Reprodução Humana | Fertilização in Vitro | Planejamento Reprodutivo
            </p>

            <p className="text-[13.5px] text-[#0D303A]/75">Rio Verde — Goiás</p>
          </div>

          <div className="md:col-span-6 md:text-right flex flex-col md:items-end justify-between gap-4">
            <div>
              <p className="text-[13px] text-[#0D303A]/65">Agendamento particular</p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('rodape')}
                className="inline-block mt-1 text-[15px] font-medium text-[#194C65] hover:text-[#0D303A] border-b border-[#194C65]/30 hover:border-[#0D303A] transition-colors pb-0.5 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#194C65]"
              >
                Consultas pelo WhatsApp: (64) 99978-1213
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#0D303A]/75">
              <button
                type="button"
                onClick={() => onOpenLegal('privacidade')}
                className="hover:text-[#0D303A] underline underline-offset-4 decoration-[#D0C5A7] transition-colors cursor-pointer whitespace-nowrap py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#194C65]"
              >
                Política de Privacidade
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('institucional')}
                className="hover:text-[#0D303A] underline underline-offset-4 decoration-[#D0C5A7] transition-colors cursor-pointer whitespace-nowrap py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#194C65]"
              >
                Informações Institucionais
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12.5px] leading-[1.6] text-[#0D303A]/65">
          <p className="max-w-2xl">
            Conteúdo informativo. A indicação de exames e tratamentos depende de avaliação médica
            individualizada. Nenhum tratamento reprodutivo garante gravidez.
          </p>
          <p className="whitespace-nowrap shrink-0">
            © 2026 Dr. Edson Marques. Todos os direitos reservados.
          </p>
        </div>

        {/* Skale Marketing Agency Credit — Full Clickable Instagram Button */}
        <div className="mt-8 pt-6 border-t border-[#D0C5A7]/40">
          <a
            href={SKALE_INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Gestão de tráfego pago e desenvolvimento de site pela Skale Marketing — Acessar Instagram @skale.business"
            className="btn-sheen group relative flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 px-5 sm:px-7 py-4 rounded-xl bg-gradient-to-r from-[#092129] via-[#0D303A] to-[#133A4B] border border-[#9EC6E8]/25 hover:border-[#9EC6E8]/60 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#194C65]"
          >
            {/* Subtle architectural corner markers */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-[#9EC6E8]/45 opacity-60 group-hover:opacity-100 transition-opacity"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-[#D0C5A7]/55 opacity-60 group-hover:opacity-100 transition-opacity"
            />

            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 text-center sm:text-left">
              <div className="shrink-0 flex items-center justify-center overflow-hidden -my-2">
                <img
                  src={SKALE_LOGO_SRC}
                  alt="Skale Marketing"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-14 sm:h-16 w-auto object-contain select-none transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="hidden sm:block h-7 w-[1px] bg-[#9EC6E8]/25 shrink-0" aria-hidden="true" />

              <p className="text-[12.5px] sm:text-[13px] leading-[1.5] text-[#EAE5DB]/90">
                Gestão de tráfego pago e desenvolvimento de site pela{' '}
                <span className="font-semibold text-white">Skale Marketing</span>
              </p>
            </div>

            <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#9EC6E8] group-hover:text-white transition-colors whitespace-nowrap shrink-0">
              <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>@skale.business</span>
              <ArrowUpRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>
          </a>
        </div>
      </div>
    </footer>
  );
}
