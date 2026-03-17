import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useTranslations } from '../hooks/useTranslations';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';

const navLinksConfig = [
  { to: '/', key: 'inicio', isHash: false },
  { to: '/nosotros', key: 'nosotros', isHash: false },
  { to: '/servicios', key: 'servicios', isHash: false },
  { to: '/equipo', key: 'equipo', isHash: false },
  { to: '/blog', key: 'blog', isHash: false },
  { to: '/#contacto', key: 'contacto', isHash: true },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isDark } = useTheme();
  const t = useTranslations();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => setIsMobileMenuOpen(false);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? isDark
            ? 'bg-[#020617]/95 backdrop-blur-md shadow-sm border-b border-[#1f2937]'
            : 'bg-white/80 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Navegación principal">
        <div className="grid grid-cols-3 items-center h-16 md:h-20">
          {/* Logo - izquierda */}
          <Link
            to="/"
            className="text-xl font-bold tracking-tight text-primary-main hover:text-primary-hover transition-colors justify-self-start"
          >
            JRZ
          </Link>

          {/* Enlaces - centro (solo desktop) */}
          <ul className="hidden md:flex items-center justify-center gap-8">
            {navLinksConfig.map((link) => (
              <li key={link.to}>
                {link.isHash ? (
                  <a
                    href={link.to}
                    className={`text-sm font-medium transition-colors duration-200 hover:text-primary-hover ${
                      isScrolled ? (isDark ? 'text-[#e5e7eb]' : 'text-primary-dark') : 'text-primary-main'
                    }`}
                  >
                    {t.nav[link.key]}
                  </a>
                ) : (
                  <Link
                    to={link.to}
                    className={`text-sm font-medium transition-colors duration-200 hover:text-primary-hover ${
                      isScrolled ? (isDark ? 'text-[#e5e7eb]' : 'text-primary-dark') : 'text-primary-main'
                    }`}
                  >
                    {t.nav[link.key]}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Derecha: idioma + dark mode + menú móvil */}
          <div className="flex items-center justify-end gap-1">
            <LanguageToggle />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-primary-main hover:text-primary-hover transition-colors"
              aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMobileMenuOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className={`md:hidden overflow-hidden backdrop-blur-md ${
              isDark ? 'bg-[#020617]/98 border-t border-[#1f2937]' : 'bg-white/95'
            }`}
          >
            <ul className="px-4 pb-4 space-y-2">
              {navLinksConfig.map((link) => (
                <li key={link.to}>
                  {link.isHash ? (
                    <a
                      href={link.to}
                      onClick={handleLinkClick}
                      className={`block py-2 text-base font-medium ${isDark ? 'text-[#e5e7eb]' : ''}`}
                      style={!isDark ? { color: '#175c81' } : {}}
                    >
                      {t.nav[link.key]}
                    </a>
                  ) : (
                    <Link
                      to={link.to}
                      onClick={handleLinkClick}
                      className={`block py-2 text-base font-medium ${isDark ? 'text-[#e5e7eb]' : ''}`}
                      style={!isDark ? { color: '#175c81' } : {}}
                    >
                      {t.nav[link.key]}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
