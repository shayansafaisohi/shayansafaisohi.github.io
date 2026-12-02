'use client';

import { Check } from 'lucide-react';
import { useLang } from './LanguageProvider';

// Kept from the original page (styled and translated, nothing shows it at the moment)
export function Toast() {
  const { dict } = useLang();
  return (
    <div id="toast" role="status" aria-live="polite" className="fixed bottom-6 left-1/2 z-[70] glass-card px-5 py-3 rounded-2xl flex items-center gap-3 ring-1 ring-emerald-400/40 shadow-2xl">
      <div className="w-6 h-6 rounded-full bg-emerald-400/15 text-emerald-300 flex items-center justify-center">
        <Check className="w-4 h-4" />
      </div>
      <span className="text-xs font-medium text-slate-200" id="toast-msg">{dict.toastMsg}</span>
    </div>
  );
}
