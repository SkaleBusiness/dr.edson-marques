export const WHATSAPP_URL =
  'https://wa.me/5564999781213?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20quero%20agendar%20uma%20consulta%20com%20o%20doutor%20Edson%20Marques.';

export type CtaLocation =
  | 'header'
  | 'hero'
  | 'acolhimento'
  | 'indicacoes'
  | 'tratamento_fiv'
  | 'tratamento_congelamento'
  | 'tratamento_infertilidade'
  | 'tratamento_perdas'
  | 'diagnostico'
  | 'sobre'
  | 'primeiro_passo'
  | 'faq'
  | 'cta_final'
  | 'rodape'
  | 'flutuante_desktop'
  | 'barra_mobile';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

const CONSENT_STORAGE_KEY = 'dr_edson_marques_analytics_consent';

export function hasAnalyticsConsent(): boolean {
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY) !== 'denied';
  } catch {
    return true;
  }
}

export function setAnalyticsConsent(allowed: boolean): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, allowed ? 'granted' : 'denied');
  } catch {
    // Storage unavailable in restricted browser context
  }
}

/**
 * Registers non-sensitive conversion events for GTM, GA4, and Meta Ads.
 * Never transmits any clinical or personal patient health information.
 */
export function trackWhatsAppClick(location: CtaLocation): void {
  if (!hasAnalyticsConsent()) return;

  try {
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: 'whatsapp_agendamento_click',
        cta_location: location,
        channel: 'whatsapp',
      });
    }

    if (typeof window.gtag === 'function') {
      window.gtag('event', 'contact_whatsapp', {
        event_category: 'engagement',
        event_label: location,
      });
    }

    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Contact', {
        content_name: location,
      });
    }
  } catch {
    // Non-blocking telemetry safeguard
  }
}
