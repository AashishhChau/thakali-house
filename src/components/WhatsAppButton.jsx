import { restaurantInfo } from "../data/restaurantInfo";
import { buildWhatsAppLink } from "../utils/format";

export function WhatsAppFloatingButton() {
  const link = buildWhatsAppLink(
    restaurantInfo.whatsappNumber,
    "Hello, I would like to know more about your restaurant and menu."
  );
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Thakali House on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-pine text-white shadow-lift transition-transform hover:scale-105 sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}

export function WhatsAppCta({ message, className = "", label = "Chat With Us on WhatsApp" }) {
  const link = buildWhatsAppLink(restaurantInfo.whatsappNumber, message || "Hello, I would like to know more about your restaurant and menu.");
  return (
    <a href={link} target="_blank" rel="noopener noreferrer" className={`btn-whatsapp ${className}`}>
      <WhatsAppIcon className="h-5 w-5" />
      {label}
    </a>
  );
}

function WhatsAppIcon({ className }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.02 3C9.4 3 4 8.4 4 15.02c0 2.36.66 4.56 1.8 6.44L4 29l7.72-1.75a11.9 11.9 0 0 0 4.3.8h.01c6.62 0 12.02-5.4 12.02-12.03C28.05 8.4 22.65 3 16.02 3zm0 21.94h-.01a9.9 9.9 0 0 1-5.05-1.39l-.36-.21-4.58 1.04 1.06-4.47-.24-.38a9.9 9.9 0 0 1-1.53-5.31c0-5.5 4.48-9.98 10-9.98 2.67 0 5.18 1.04 7.07 2.93a9.9 9.9 0 0 1 2.93 7.06c0 5.51-4.48 9.71-9.29 9.71zm5.47-7.36c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.24-.46-2.37-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.6-.91-2.2-.24-.58-.49-.5-.67-.5-.17 0-.37-.02-.57-.02-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.87 1.21 3.07c.15.2 2.09 3.19 5.06 4.47.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35z" />
    </svg>
  );
}
