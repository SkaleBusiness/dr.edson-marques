import { BrandLogo, WhatsAppIcon } from './BrandMark';
import { ScrollProgressRail } from './FuturisticMotion';
import { trackWhatsAppClick, WHATSAPP_URL } from '../utils/analytics';

const NAV_LINKS = [
  { href: '#acolhimento', label: 'Acolhimento' },
  { href: '#indicacoes', label: 'Quando Procurar' },
  { href: '#tratamentos', label: 'Tratamentos' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#primeiro-passo', label: 'Primeiro Passo' },
] as const;

export function Header() {
  return (
    <header className="md:sticky md:top-0 z-40 w-full bg-[#FAF7F2]/88 backdrop-blur-xl border-b border-[#D0C5A7]/45">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-18 sm:h-20 flex items-center justify-between gap-6 lg:gap-8">
        <a
          href="#topo"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#194C65] rounded-sm shrink-0 transition-opacity duration-200 hover:opacity-90"
          aria-label="Dr. Edson Marques — Início"
        >
          <BrandLogo className="h-9 sm:h-11 w-auto" />
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-6 text-[13.5px] font-medium text-[#0D303A]/80"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative whitespace-nowrap shrink-0 py-1.5 hover:text-[#194C65] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#194C65]"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-[#194C65] via-[#9EC6E8] to-[#D0C5A7] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('header')}
            className="btn-sheen inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium tracking-[0.02em] text-white bg-gradient-to-r from-[#194C65] to-[#0D303A] hover:from-[#0D303A] hover:to-[#194C65] rounded-lg shadow-xs transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#194C65]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Agendar Consulta</span>
          </a>
        </div>
      </div>

      {/* Luminous scroll progress hairline */}
      <div className="hidden md:block">
        <ScrollProgressRail />
      </div>
    </header>
  );
}
