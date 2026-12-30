import { track } from "@vercel/analytics";

export type ConversionEvent =
  | "phone_header_click"
  | "phone_hero_click"
  | "phone_emergency_click"
  | "phone_footer_click"
  | "phone_mobile_click"
  | "phone_final_click"
  | "phone_service_page_click"
  | "phone_contact_page_click"
  | "phone_service_area_page_click"
  | "consultation_cta_click"
  | "consultation_hero_click"
  | "consultation_mobile_click"
  | "consultation_final_click"
  | "consultation_service_page_click"
  | "contact_form_attempt"
  | "contact_form_success"
  | "contact_form_failure";

type GoogleTag = (command: "event", eventName: string, params?: Record<string, string>) => void;

/**
 * Groups site events into a few Google Analytics names. `generate_lead` is
 * Google's recommended name for a submitted inquiry. Only the button location
 * is sent, never anything a visitor typed.
 */
export function toGoogleEvent(event: ConversionEvent): {
  name: string;
  params?: Record<string, string>;
} {
  if (event === "contact_form_success") return { name: "generate_lead" };

  const click = /^(phone|consultation)_(.+)_click$/.exec(event);
  if (click) return { name: `${click[1]}_click`, params: { placement: click[2] } };

  return { name: event };
}

export function trackConversion(event: ConversionEvent) {
  try {
    track(event);
  } catch {
    // Analytics must never block calling or form submission.
  }

  try {
    const { gtag } = window as Window & { gtag?: GoogleTag };
    const { name, params } = toGoogleEvent(event);
    gtag?.("event", name, params);
  } catch {
    // Same rule for Google Analytics, which ad blockers often remove.
  }
}
