import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

const GlobeIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const ChevronDownIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  const { isDark } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const label = lang === 'es' ? 'ES' : 'EN';

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-sm transition-colors ${
          isDark
            ? 'bg-gray-800 text-white border border-gray-700 hover:bg-gray-700'
            : 'bg-white text-gray-900 border border-gray-900 hover:bg-gray-50'
        }`}
        aria-label="Seleccionar idioma"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <GlobeIcon className="w-4 h-4 flex-shrink-0" />
        <span>{label}</span>
        <ChevronDownIcon className={`w-4 h-4 flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <ul
          role="listbox"
          className={`absolute right-0 top-full mt-2 py-1 rounded-lg shadow-lg min-w-[140px] z-50 ${
            isDark
              ? 'bg-gray-800 border border-gray-700'
              : 'bg-white border border-gray-200'
          }`}
        >
          <li role="option">
            <button
              type="button"
              onClick={() => { setLang('es'); setIsOpen(false); }}
              className={`w-full px-4 py-2 text-left text-sm font-medium flex items-center gap-2 ${
                lang === 'es'
                  ? isDark ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-900'
                  : isDark ? 'text-white hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              ES
            </button>
          </li>
          <li role="option">
            <button
              type="button"
              onClick={() => { setLang('en'); setIsOpen(false); }}
              className={`w-full px-4 py-2 text-left text-sm font-medium flex items-center gap-2 ${
                lang === 'en'
                  ? isDark ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-900'
                  : isDark ? 'text-white hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              EN
            </button>
          </li>
        </ul>
      )}
    </div>
  );
}
