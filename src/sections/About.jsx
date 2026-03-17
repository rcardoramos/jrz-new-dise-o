import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { useTranslations } from '../hooks/useTranslations';

export default function About() {
  const t = useTranslations();
  const about = t.about || {};
  return (
    <SectionWrapper id="nosotros" className="bg-white">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: '#175c81' }}>
            {about.title}
          </h2>
          <div className="space-y-6 mb-8">
            <p className="text-lg text-gray-600 leading-relaxed">
              {about.paragraph1}
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              {about.paragraph2}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-gray-100"
              style={{ color: '#175c81' }}
            >
              {about.badgeSbs}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-gray-100"
              style={{ color: '#175c81' }}
            >
              {about.badgeCapitanias}
            </motion.span>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative h-64 lg:h-80 rounded-2xl overflow-hidden"
          style={{ backgroundColor: '#0B1F3A' }}
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 40L40 0H20L0 20M40 20V40H20' fill='%232eaccb' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`,
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-6xl opacity-30">⚓</span>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
