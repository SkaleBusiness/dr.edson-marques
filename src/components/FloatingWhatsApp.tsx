import { motion } from 'motion/react';
import { WhatsAppIcon } from './BrandMark';
import { trackWhatsAppClick, WHATSAPP_URL } from '../utils/analytics';

export function FloatingWhatsApp() {
  return (
    <>
      {/* Desktop sleek frosted-border floating WhatsApp CTA */}
      <motion.a
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -2 }}
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick('flutuante_desktop')}
        aria-label="Agendar consulta pelo WhatsApp"
        className="btn-sheen hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 px-5 py-3 rounded-full bg-gradient-to-r from-[#194C65] to-[#0D303A] hover:from-[#0D303A] hover:to-[#194C65] text-white shadow-lg border border-[#9EC6E8]/40 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#194C65]"
      >
        <WhatsAppIcon className="w-4 h-4 shrink-0 text-[#9EC6E8]" />
        <span className="text-[13px] font-medium tracking-[0.02em] whitespace-nowrap">
          Agendar pelo WhatsApp
        </span>
      </motion.a>

      {/* Mobile safe-area fixed bottom scheduling bar (well below 15% viewport height) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0D303A]/95 backdrop-blur-md border-t border-[#9EC6E8]/25 px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] text-[#9EC6E8] leading-tight truncate">
              Dr. Edson Marques · Rio Verde
            </p>
            <p className="text-[12.5px] font-medium text-white leading-tight tabular-nums mt-0.5">
              (64) 99978-1213
            </p>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('barra_mobile')}
            className="btn-sheen inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[12.5px] font-semibold tracking-[0.04em] text-[#0D303A] bg-[#FAF7F2] active:bg-[#EAE5DB] rounded-lg whitespace-nowrap shrink-0 min-h-[42px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9EC6E8]"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#194C65]" />
            <span>AGENDAR CONSULTA</span>
          </a>
        </div>
      </div>
    </>
  );
}
