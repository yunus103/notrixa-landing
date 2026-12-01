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
      className="fixed right-[max(16px,env(safe-area-inset-right))] bottom-[max(16px,env(safe-area-inset-bottom))] z-40 grid size-13 place-items-center rounded-full bg-[#25d366] text-[#06210f] shadow-[0_12px_32px_-10px_rgba(37,211,102,0.55),0_0_0_1px_rgba(255,255,255,0.12)_inset] transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[#2fe072] hover:shadow-[0_16px_36px_-10px_rgba(37,211,102,0.7),0_0_0_1px_rgba(255,255,255,0.18)_inset] active:translate-y-0 sm:right-[max(24px,env(safe-area-inset-right))] sm:bottom-[max(24px,env(safe-area-inset-bottom))]"
    >
      <FaWhatsapp aria-hidden className="size-[26px]" />
    </a>
  );
}
