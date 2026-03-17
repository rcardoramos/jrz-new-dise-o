import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

export function useTranslations() {
  const { lang } = useLanguage();
  return translations[lang] || translations.es;
}
