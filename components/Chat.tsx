'use client';

import { useEffect, useRef, useState } from 'react';
import { Send, Sparkles, X } from 'lucide-react';
import { CHAT_ENDPOINT } from '@/data/site';
import type { TKey } from '@/data/i18n';
import { useLang } from './LanguageProvider';
import { T } from './T';

type Msg = { role: 'user' | 'assistant'; content: string; err?: boolean; typing?: boolean };

// Bot text: escape, then **bold**, links and line breaks
function formatBot(text: string) {
  const esc = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return esc
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(https?:\/\/[^\s<)]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>')
    .replace(/\n/g, '<br>');
}

const TYPING = '<span class="typing"><i></i><i></i><i></i></span>';
const suggestions: TKey[] = ['chatQ1', 'chatQ2', 'chatQ3'];

export function Chat() {
  const { dict } = useLang();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]); // what is on screen, including failed turns
  const history = useRef<Msg[]>([]); // what is sent to the Worker (successful turns only)
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState('');
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try { history.current = JSON.parse(sessionStorage.getItem('chat_history') || '[]'); } catch { history.current = []; }
    setMsgs([...history.current]);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('chat-open', open);
    if (open && window.matchMedia('(pointer: fine)').matches) {
      const t = setTimeout(() => field.current?.focus(), 300);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [msgs]);

  const resize = () => {
    const el = field.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 110) + 'px';
  };

  async function send(raw: string) {
    const text = raw.trim();
    if (!text || busy) return;
    history.current.push({ role: 'user', content: text });
    setInput('');
    if (field.current) field.current.style.height = '';
    setBusy(true);
    // Like the original log, failed turns stay on screen; only successful ones are sent again
    setMsgs((prev) => [...prev, { role: 'user', content: text }, { role: 'assistant', content: '', typing: true }]);
    const setBot = (m: Msg) => setMsgs((prev) => [...prev.slice(0, -1), m]);
    let reply = '';
    try {
      if (!CHAT_ENDPOINT) throw Object.assign(new Error('offline'), { kind: 'offline' });
      const res = await fetch(CHAT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.current.slice(-12) }),
      });
      if (!res.ok || !res.body) throw Object.assign(new Error('http'), { kind: res.status === 429 ? 'busy' : 'error' });
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        setBot({ role: 'assistant', content: reply });
      }
      if (!reply.trim()) throw Object.assign(new Error('empty'), { kind: 'error' });
      history.current.push({ role: 'assistant', content: reply });
      try { sessionStorage.setItem('chat_history', JSON.stringify(history.current.slice(-20))); } catch {}
    } catch (err) {
      history.current.pop();
      const kind = (err as { kind?: string }).kind;
      setBot({ role: 'assistant', content: kind === 'offline' ? dict.chatOffline : kind === 'busy' ? dict.chatBusy : dict.chatError, err: true });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button id="chat-fab" className="no-print" onClick={() => setOpen((o) => !o)} aria-label="AI assistant" aria-expanded={open}>
        <Sparkles className="ic-open w-6 h-6" />
        <X className="ic-close w-6 h-6" />
      </button>
      <section id="chat-panel" className="no-print" role="dialog" aria-label="AI assistant">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/5">
          <div className="chat-orb"></div>
          <div className="flex-1 min-w-0">
            <T as="div" k="chatTitle" className="font-display font-bold text-white text-[15px] leading-tight" />
            <div className="text-[11px] text-emerald-300/90 flex items-center gap-1.5 mt-0.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span><T k="chatSub" /></div>
          </div>
          <button onClick={() => setOpen(false)} aria-label="Close" className="w-8 h-8 rounded-lg grid place-items-center text-slate-400 hover:text-white hover:bg-white/5 transition-colors"><X className="w-4 h-4" /></button>
        </div>
        <div id="chat-log" aria-live="polite" ref={log}>
          <T as="div" k="chatGreeting" className="msg bot" />
          {msgs.length === 0 && (
            <div id="chat-suggest" className="flex flex-col items-start gap-2 pt-1">
              {suggestions.map((k) => <T key={k} as="button" k={k} className="chat-chip" onClick={() => send(dict[k])} />)}
            </div>
          )}
          {msgs.map((m, i) => m.role === 'user'
            ? <div key={i} className="msg user" dir="auto">{m.content}</div>
            : m.err
              ? <div key={i} className="msg bot err" dir="auto">{m.content}</div>
              : <div key={i} className="msg bot" dir="auto" dangerouslySetInnerHTML={{ __html: m.typing ? TYPING : formatBot(m.content) }} />)}
        </div>
        <form id="chat-form" onSubmit={(e) => { e.preventDefault(); send(input); }} className="m-3 mt-0 flex items-end gap-2 rounded-2xl bg-white/[0.04] ring-1 ring-white/10 p-2 ps-3.5 focus-within:ring-cyan-400/50 transition-shadow">
          <textarea
            id="chat-input" ref={field} rows={1} maxLength={1000} placeholder={dict.chatPlaceholder} value={input}
            onChange={(e) => { setInput(e.target.value); resize(); }}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(input); } }}
          ></textarea>
          <button id="chat-send" type="submit" aria-label="Send" disabled={busy || !input.trim()}><Send className="w-4 h-4" /></button>
        </form>
      </section>
    </>
  );
}
