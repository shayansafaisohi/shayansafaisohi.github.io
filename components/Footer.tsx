import { Github, Linkedin, Mail, Send } from 'lucide-react';
import { EMAIL_HREF, GITHUB, LINKEDIN, SITE_REPO, TELEGRAM_BOT } from '@/data/site';
import { T } from './T';

const iconLink = 'btn-ghost w-11 h-11 rounded-xl hover:text-white grid place-items-center';

export function Footer() {
  return (
    <footer className="pt-10 border-t border-white/5 flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
      <div className="flex flex-col items-center sm:items-start gap-1.5">
        <T as="div" k="footerText" className="text-xs text-slate-500 font-mono" />
        <T as="a" k="siteSource" href={SITE_REPO} target="_blank" rel="noopener" className="text-xs text-slate-400 hover:text-cyan-300 underline underline-offset-4 decoration-white/20 transition-colors" />
      </div>
      <div id="contact-links" className="flex items-center gap-2">
        <a href={EMAIL_HREF} target="_blank" rel="noopener" data-email-link aria-label="Email" title="Email" className={`${iconLink} text-cyan-300`}>
          <Mail className="w-5 h-5" />
        </a>
        <a href={TELEGRAM_BOT} target="_blank" rel="noopener" aria-label="Telegram" title="Telegram" className={`${iconLink} text-sky-300`}>
          <Send className="w-5 h-5" />
        </a>
        <a href={GITHUB} target="_blank" rel="noopener" aria-label="GitHub" title="GitHub" className={`${iconLink} text-slate-200`}>
          <Github className="w-5 h-5" />
        </a>
        {LINKEDIN && (
          <a href={LINKEDIN} target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn" className={`${iconLink} text-blue-300`}>
            <Linkedin className="w-5 h-5" />
          </a>
        )}
      </div>
    </footer>
  );
}
