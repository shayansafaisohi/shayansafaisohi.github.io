import en from './en.json';
import fa from './fa.json';
import de from './de.json';
import fr from './fr.json';
import ar from './ar.json';
import es from './es.json';
import it from './it.json';
import ru from './ru.json';
import zh from './zh.json';
import landmarksJson from '../landmarks.json';

export type Dict = typeof en;
export type TKey = keyof Dict;

// Order matches the language menu
export const translations = { en, fa, de, fr, ar, es, it, ru, zh } satisfies Record<string, Dict>;
export type Lang = keyof typeof translations;
export const DEFAULT_LANG: Lang = 'fa';

export type Landmark = (typeof landmarksJson)['en'];
export const landmarks: Record<Lang, Landmark> = landmarksJson;

// Menu labels and flags, as in the original page
export const languageMenu: { lang: Lang; label: string; flag: string }[] = [
  { lang: 'en', label: 'English', flag: 'us' },
  { lang: 'fa', label: 'فارسی', flag: 'ir' },
  { lang: 'de', label: 'Deutsch', flag: 'de' },
  { lang: 'fr', label: 'Français', flag: 'fr' },
  { lang: 'ar', label: 'العربية', flag: 'sa' },
  { lang: 'es', label: 'Español', flag: 'es' },
  { lang: 'it', label: 'Italiano', flag: 'it' },
  { lang: 'ru', label: 'Русский', flag: 'ru' },
  { lang: 'zh', label: '简体中文', flag: 'cn' },
];

// Script-specific fonts are fetched only when that language is first selected
export const extraFonts: Partial<Record<Lang, string>> = {
  ar: 'family=Noto+Sans+Arabic:wght@400;500;600;700&family=Noto+Kufi+Arabic:wght@600;700;800',
  ru: 'family=Manrope:wght@400;500;600;700;800',
  zh: 'family=Noto+Sans+SC:wght@400;500;700',
};
