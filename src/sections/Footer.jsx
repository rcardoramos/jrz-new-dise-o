import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslations } from '../hooks/useTranslations';

// Enlace del Libro de Reclamaciones: pegar aquí la URL del formulario cuando esté listo (ej: '/libro-reclamaciones' o 'https://forms.google.com/...')
const COMPLAINTS_BOOK_URL = '/libro-reclamaciones';

const quickLinks = [
  { to: '/', labelKey: 'inicio', isHash: false },
  { to: '/nosotros', labelKey: 'nosotros', isHash: false },
  { to: '/servicios', labelKey: 'servicios', isHash: false },
  { to: '/equipo', labelKey: 'equipo', isHash: false },
  { to: '/blog', labelKey: 'blog', isHash: false },
  { to: '/#contacto', labelKey: 'contacto', isHash: true },
];

const socialLinks = [
  {
    href: 'https://wa.me/51998126965',
    label: 'WhatsApp',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
  {
    href: 'https://www.linkedin.com',
    label: 'LinkedIn',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

const EnvelopeIcon = () => (
  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

export default function Footer() {
  const t = useTranslations();
  const nav = t.nav || {};
  const footer = t.footer || {};

  return (
    <footer className="bg-[#0B1F3A] text-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {/* Columna 1: Marca */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <span className="text-xl font-bold theme-accent">
              JRZ
            </span>
            <p className="mt-4 text-gray-300 text-sm leading-relaxed max-w-xs">
              {footer.description || 'J.R.Z. Ajustadores y Peritos de Seguros S.A.C.'}
            </p>
          </motion.div>

          {/* Columna 2: Enlaces rápidos */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
          >
            <h3 className="font-semibold mb-4 theme-accent">
              {footer.quickLinks || 'Enlaces rápidos'}
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  {link.isHash ? (
                    <a
                      href={link.to}
                      className="text-gray-300 hover:text-white transition-colors text-sm"
                    >
                      {nav[link.labelKey] || link.labelKey}
                    </a>
                  ) : (
                    <Link
                      to={link.to}
                      className="text-gray-300 hover:text-white transition-colors text-sm"
                    >
                      {nav[link.labelKey] || link.labelKey}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Columna 3: Servicio al cliente */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="font-semibold mb-4 theme-accent">
              {footer.customerService || 'Servicio al cliente'}
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>Av. Pedro Venturo 591, Surco, Lima</li>
              <li>
                <a href="tel:+51998126965" className="hover:text-white transition-colors">
                  +51 998 126 965
                </a>
              </li>
              <li>
                <a
                  href="mailto:jrzperitajes@jrzperu.com"
                  className="hover:text-white transition-colors inline-flex items-center gap-2"
                >
                  <EnvelopeIcon />
                  jrzperitajes@jrzperu.com
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Columna 4: Mantente conectado - Redes sociales */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            <h3 className="font-semibold mb-4 theme-accent">
              {footer.stayConnected || 'Mantente conectado'}
            </h3>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/10 hover:bg-[#2eaccb]/30 transition-colors"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            {COMPLAINTS_BOOK_URL.startsWith('http') ? (
              <a
                href={COMPLAINTS_BOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center px-4 py-2 rounded-lg theme-btn hover:opacity-90 transition-opacity text-sm font-medium"
              >
                {footer.complaintsBook || 'Libro de reclamaciones'}
              </a>
            ) : (
              <Link
                to={COMPLAINTS_BOOK_URL}
                className="mt-4 inline-flex items-center px-4 py-2 rounded-lg theme-btn hover:opacity-90 transition-opacity text-sm font-medium"
              >
                {footer.complaintsBook || 'Libro de reclamaciones'}
              </Link>
            )}
          </motion.div>
        </div>

        {/* Barra inferior: Copyright y legal */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-sm text-gray-400"
        >
          <span>© {new Date().getFullYear()} J.R.Z. Ajustadores y Peritos de Seguros S.A.C. {footer.allRights}</span>
          <span className="hidden sm:inline text-gray-500">|</span>
          <div className="flex gap-4">
            <a href="/politica-privacidad" className="hover:text-white transition-colors">
              {footer.privacy}
            </a>
            <a href="/terminos" className="hover:text-white transition-colors">
              {footer.terms}
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
