import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { useTranslations } from '../hooks/useTranslations';

export default function Contact() {
  const t = useTranslations();
  const contact = t.contact || {};
  const form = contact.form || {};
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = form.nameRequired || 'El nombre es requerido';
    if (!formData.email.trim()) newErrors.email = form.emailRequired || 'El email es requerido';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = form.emailInvalid || 'Email inválido';
    }
    if (!formData.message.trim()) newErrors.message = form.messageRequired || 'El mensaje es requerido';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setErrors({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  return (
    <SectionWrapper id="contacto" className="bg-gray-50">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: '#175c81' }}>
            {contact.title}
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-500 mb-1">{contact.addressLabel}</h3>
              <p className="text-gray-700">
                {contact.address}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-500 mb-1">{contact.phoneLabel}</h3>
              <a
                href="tel:+51998126965"
                className="text-lg font-medium transition-colors hover:opacity-80"
                style={{ color: '#2eaccb' }}
              >
                +51 998 126 965
              </a>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-500 mb-1">{contact.emailLabel}</h3>
              <a
                href="mailto:jrzperitajes@jrzperu.com"
                className="text-lg font-medium transition-colors hover:opacity-80"
                style={{ color: '#2eaccb' }}
              >
                jrzperitajes@jrzperu.com
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8 rounded-2xl bg-white shadow-sm text-center"
            >
              <div className="text-4xl mb-4">✓</div>
              <h3 className="text-xl font-semibold mb-2" style={{ color: '#175c81' }}>
                {contact.successTitle}
              </h3>
              <p className="text-gray-600">
                {contact.successMessage}
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  {form.nameLabel}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-[#2eaccb] ${
                    errors.name ? 'border-red-500' : 'border-gray-200'
                  }`}
                  placeholder={form.namePlaceholder}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1 text-sm text-red-500">{errors.name}</p>
                )}
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  {form.emailLabel}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-[#2eaccb] ${
                    errors.email ? 'border-red-500' : 'border-gray-200'
                  }`}
                  placeholder={form.emailPlaceholder}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-sm text-red-500">{errors.email}</p>
                )}
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  {form.messageLabel}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className={`w-full px-4 py-3 rounded-lg border transition-colors resize-none focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-[#2eaccb] ${
                    errors.message ? 'border-red-500' : 'border-gray-200'
                  }`}
                  placeholder={form.messagePlaceholder}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1 text-sm text-red-500">{errors.message}</p>
                )}
              </div>
              <button
                type="submit"
                className="w-full py-4 rounded-lg font-semibold text-white transition-all duration-300 hover:opacity-90"
                style={{ backgroundColor: '#2b6aac' }}
              >
                {form.submit}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
