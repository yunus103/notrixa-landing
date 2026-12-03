import { FaWhatsapp } from "react-icons/fa";

// Bottom-right, clear of the iOS home indicator. The cookie banner should keep this corner free.
// Square tile with an ink rim and a hard offset shadow (Kaşe: no round pills, no glow).
export function WhatsAppButton({ number }: { number: string }) {
  const cleanNumber = number.replace(/\D/g, "");
  if (!cleanNumber) return null;

  return (
    <a
      href={`https://wa.me/${cleanNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile yazın (yeni sekmede açılır)"
      className="fixed right-[max(16px,env(safe-area-inset-right))] bottom-[max(16px,env(safe-area-inset-bottom))] z-40 grid size-13 place-items-center rounded-lg border-2 border-ink bg-whatsapp text-white shadow-[3px_3px_0_0_var(--ink)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-px sm:right-[max(24px,env(safe-area-inset-right))] sm:bottom-[max(24px,env(safe-area-inset-bottom))]"
    >
      <FaWhatsapp aria-hidden className="size-[27px]" />
    </a>
  );
}
