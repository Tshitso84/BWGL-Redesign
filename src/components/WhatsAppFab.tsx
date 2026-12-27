import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/catalog';

interface WhatsAppFabProps {
  cartCount: number;
}

export function WhatsAppFab({ cartCount }: WhatsAppFabProps) {
  const message =
    cartCount > 0
      ? `Hi BWGL Group, I'd like a quote for my BoniClean selection (${cartCount} items in my cart).`
      : `Hi BWGL Group, I'd like a quote for BoniClean supplies or commercial cleaning.`;

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50">
      <a
        href={buildWhatsAppUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="animate-once-pulse inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 rounded-full bg-whatsapp-green text-on-whatsapp shadow-lg hover:opacity-95 transition-opacity font-label text-sm font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp-green focus-visible:ring-offset-2"
      >
        <MessageCircle className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
        <span>WhatsApp Quote</span>
      </a>
    </div>
  );
}
