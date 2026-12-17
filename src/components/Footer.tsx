import { BrandLogo } from './BrandMark';
import { trackWhatsAppClick, WHATSAPP_URL } from '../utils/analytics';

export type LegalModalType = 'privacidade' | 'institucional' | null;

interface FooterProps {
  onOpenLegal: (type: Exclude<LegalModalType, null>) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-[#FAF7F2] border-t border-[#D0C5A7]/60 pt-14 pb-24 md:pb-14">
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
      </div>
    </footer>
  );
}
