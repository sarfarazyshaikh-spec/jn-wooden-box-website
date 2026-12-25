import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteConfig';

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with J N Wooden Box on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#0F2B21] text-[#FFFFFF] border border-[#C8A252] px-4 py-3 shadow-[0_12px_28px_-6px_rgba(10,29,22,0.55)] hover:bg-[#163A2C] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#DEC07B]"
    >
      <MessageCircle className="w-5 h-5 text-[#DEC07B] shrink-0" aria-hidden="true" />
      <span className="text-sm font-semibold whitespace-nowrap hidden sm:inline pr-1">WhatsApp Us</span>
    </a>
  );
}
