declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

const GADS_ID = process.env.NEXT_PUBLIC_GADS_ID?.trim();
const GADS_WHATSAPP_LABEL = process.env.NEXT_PUBLIC_GADS_WHATSAPP_LABEL?.trim();
const GADS_FORM_LABEL = process.env.NEXT_PUBLIC_GADS_FORM_LABEL?.trim();

export function trackWhatsAppClick(source: string) {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", "generate_lead", {
      event_category: "engagement",
      event_label: `whatsapp_${source}`,
      method: "whatsapp",
    });

    if (GADS_ID && GADS_WHATSAPP_LABEL) {
      window.gtag("event", "conversion", {
        send_to: `${GADS_ID}/${GADS_WHATSAPP_LABEL}`,
      });
    }
  }

  if (typeof window.fbq === "function") {
    window.fbq("track", "Contact", {
      content_name: `whatsapp_${source}`,
    });
  }
}

export function trackContactSubmit(source = "contact_form") {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", "generate_lead", {
      event_category: "engagement",
      event_label: source,
      method: "form",
    });

    if (GADS_ID && GADS_FORM_LABEL) {
      window.gtag("event", "conversion", {
        send_to: `${GADS_ID}/${GADS_FORM_LABEL}`,
      });
    }
  }

  if (typeof window.fbq === "function") {
    window.fbq("track", "Lead", {
      content_name: source,
    });
  }
}
