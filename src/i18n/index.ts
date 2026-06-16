import en from './en';
import zh from './zh';
import type { LocaleStrings } from './types';

export const locales = ['en', 'zh'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

const translations: Record<Locale, LocaleStrings> = { en, zh };

export function getLocaleFromURL(url: URL): Locale {
  const pathname = url.pathname;
  for (const locale of locales) {
    if (pathname.startsWith(`/${locale}`)) return locale;
  }
  return defaultLocale;
}

export function useTranslations(locale: Locale) {
  const dict = translations[locale] as unknown as Record<string, unknown>;

  const resolve = (obj: unknown, parts: string[]): unknown => {
    if (!obj || typeof obj !== 'object') return undefined;
    const rest = parts.slice(1);
    const candidate = (obj as Record<string, unknown>)[parts[0]];
    if (rest.length === 0) return candidate;
    return resolve(candidate, rest);
  };

  const t = (key: string): any => {
    const value = resolve(dict, key.split('.'));
    return value !== undefined ? value : key;
  };

  return t;
}

export function getLocalizedPath(locale: Locale, path: string = ''): string {
  return `/${locale}${path}`;
}

export function getAlternateLocale(currentLocale: Locale): Locale {
  return currentLocale === 'en' ? 'zh' : 'en';
}
