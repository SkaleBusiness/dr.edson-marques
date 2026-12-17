import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { hasAnalyticsConsent, setAnalyticsConsent } from '../utils/analytics';
import type { LegalModalType } from './Footer';

interface LegalModalProps {
  activeModal: LegalModalType;
  onClose: () => void;
}

export function LegalModal({ activeModal, onClose }: LegalModalProps) {
  const [consentGranted, setConsentGranted] = useState(true);

  useEffect(() => {
    setConsentGranted(hasAnalyticsConsent());
  }, [activeModal]);

  useEffect(() => {
    if (!activeModal) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  const isPrivacy = activeModal === 'privacidade';

  const handleToggleConsent = () => {
    const next = !consentGranted;
    setConsentGranted(next);
    setAnalyticsConsent(next);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0D303A]/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#FAF7F2] border border-[#D0C5A7]/70 rounded-xl p-6 sm:p-8 shadow-lg max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#D0C5A7]/50">
          <h2 id="legal-modal-title" className="font-serif text-[26px] font-medium text-[#0D303A]">
            {isPrivacy ? 'Política de Privacidade' : 'Informações Institucionais'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="p-2 -mr-2 text-[#0D303A]/60 hover:text-[#0D303A] rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#194C65]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isPrivacy ? (
          <div className="mt-5 space-y-4 text-[14px] leading-[1.7] text-[#0D303A]/85">
            <p>
              Esta página tem caráter exclusivamente informativo e facilita o acesso ao agendamento de
              consultas particulares via WhatsApp com o consultório do Dr. Edson Marques (CRM-GO 20242).
            </p>
            <p>
              <strong>Não coletamos dados clínicos sensíveis neste site.</strong> Não há formulários de
              prontuário, histórico de saúde ou envio de exames pela página. Toda conversa clínica ocorre
              exclusivamente em atendimento médico reservado.
            </p>
            <p>
              Em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018), eventos
              anônimos de mensuração de clique no botão de agendamento podem ser utilizados exclusivamente
              para estatísticas de acesso, sem transmissão de informações de saúde.
            </p>

            <div className="mt-5 p-4 rounded-lg bg-[#EDF4FA] border border-[#9EC6E8]/50 flex items-center justify-between gap-4">
              <div>
                <p className="text-[13.5px] font-medium text-[#0D303A]">
                  Mensuração anônima de agendamentos
                </p>
                <p className="text-[12.5px] text-[#0D303A]/65 mt-0.5">
                  {consentGranted ? 'Ativada para cliques no WhatsApp' : 'Desativada neste navegador'}
                </p>
              </div>
              <button
                type="button"
                onClick={handleToggleConsent}
                className="px-3.5 py-2 text-[12px] font-medium text-[#194C65] bg-[#FAF7F2] border border-[#194C65]/25 hover:border-[#194C65] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {consentGranted ? 'Desativar' : 'Ativar'}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-4 text-[14px] leading-[1.7] text-[#0D303A]/80">
            <p>
              <strong>Responsável Técnico:</strong> Dr. Edson Marques — Médico registrado no Conselho
              Regional de Medicina de Goiás sob o nº <strong>CRM-GO 20242</strong>.
            </p>
            <p>
              <strong>Local de Atendimento:</strong> Rio Verde — Goiás, atendendo pacientes de toda a
              região sudoeste goiana.
            </p>
            <p>
              <strong>Canal Oficial de Agendamento:</strong> WhatsApp (64) 99978-1213.
            </p>
            <p>
              <strong>Aviso Ético (Resolução CFM nº 2.336/2023):</strong> Todas as informações aqui
              apresentadas possuem finalidade exclusivamente educativa e informativa. A definição de
              exames, diagnósticos e condutas médicas depende de avaliação clínica presencial ou
              individualizada em consulta. Nenhum procedimento de reprodução assistida garante
              gestação.
            </p>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-[#EAE5DB] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-[13px] font-medium text-white bg-[#194C65] hover:bg-[#0D303A] rounded-lg transition-colors cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
