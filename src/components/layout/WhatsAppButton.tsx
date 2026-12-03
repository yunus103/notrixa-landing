import { FaWhatsapp } from "react-icons/fa";

// Bottom-right, clear of the iOS home indicator. The cookie banner should keep this corner free.
export function WhatsAppButton({ number }: { number: string }) {
  const cleanNumber = number.replace(/\D/g, "");
  if (!cleanNumber) return null;

  return (
    <a
      href={`https://wa.me/${cleanNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile yazın (yeni sekmede açılır)"
      className="fixed right-[max(16px,env(safe-area-inset-right))] bottom-[max(16px,env(safe-area-inset-bottom))] z-40 grid size-13 place-items-center rounded-full bg-[#25d366] text-[#06210f] transition-colors duration-150 hover:bg-[#2fe072] sm:right-[max(24px,env(safe-area-inset-right))] sm:bottom-[max(24px,env(safe-area-inset-bottom))]"
    >
      <FaWhatsapp aria-hidden className="size-[26px]" />
    </a>
  );
}
