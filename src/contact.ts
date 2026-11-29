export const WHATSAPP_NUMBER = "919040441180";

export function whatsappMessageLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const FREE_LESSON_WHATSAPP = whatsappMessageLink(
  "Hi, I would like access to the free Odia AI bootcamp lesson. Please share the lesson and signup details."
);

export const PAID_299_WHATSAPP = whatsappMessageLink(
  "Hi, I am interested in the ₹299 AI Mobile App Development with AI Coding Agents — Odia Bootcamp. Please share the verified payment and access link."
);
