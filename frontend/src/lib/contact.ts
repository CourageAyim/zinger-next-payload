// Centralized contact endpoints used by all "Speak with an Engineer" CTAs.
export const PHONE_DISPLAY = "+1 (555) 010-2024";
export const PHONE_HREF = "+15550102024";
export const WHATSAPP_NUMBER = "15550102024";
export const WHATSAPP_DISPLAY = "+1 (555) 010-2024";
export const EMAIL = "hello@zingersystems.com";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Zinger Systems — I'd like to speak with an engineer about a project.",
)}`;
export const PHONE_URL = `tel:${PHONE_HREF}`;
export const EMAIL_URL = `mailto:${EMAIL}`;
