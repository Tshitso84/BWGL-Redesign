import { X } from 'lucide-react';

interface AnnouncementBarProps {
  onDismiss: () => void;
}

export function AnnouncementBar({ onDismiss }: AnnouncementBarProps) {
  return (
    <div className="bg-[#1E293B] dark:bg-[#0B0F0D] text-white border-b border-transparent dark:border-light-outline-variant/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-2 flex items-center justify-between gap-4">
        <span className="w-7 shrink-0 hidden sm:inline-block" aria-hidden="true" />
        <p className="font-label text-xs font-semibold tracking-wide text-center leading-snug">
          Free Courier &amp; PAXI delivery on orders over R650 · Nationwide PEP Stores collection available
        </p>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss delivery announcement"
          className="inline-flex items-center justify-center w-7 h-7 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
