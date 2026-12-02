import { Mail, Send } from 'lucide-react';
import { EMAIL_HREF, TELEGRAM_BOT } from '@/data/site';
import { T } from './T';

export function Footer() {
  return (
    <footer className="pt-10 border-t border-white/5 flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
      <T as="div" k="footerText" className="text-xs text-slate-500 font-mono" />
      <div id="contact-links" className="flex items-center gap-2">
        <a href={EMAIL_HREF} target="_blank" rel="noopener" data-email-link aria-label="Email" title="Email" className="btn-ghost w-11 h-11 rounded-xl text-cyan-300 hover:text-white grid place-items-center">
          <Mail className="w-5 h-5" />
        </a>
        <a href={TELEGRAM_BOT} target="_blank" rel="noopener" aria-label="Telegram" title="Telegram" className="btn-ghost w-11 h-11 rounded-xl text-sky-300 hover:text-white grid place-items-center">
          <Send className="w-5 h-5" />
        </a>
      </div>
    </footer>
  );
}
