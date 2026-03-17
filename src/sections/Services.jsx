import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { services } from '../data/services';
import { getServiceIcon } from '../components/ServiceIcons';
import { useTranslations } from '../hooks/useTranslations';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Services() {
  const t = useTranslations();
  const s = t.services || {};
  const items = services.map((srv, i) => ({
    ...srv,
    ...(s.items && s.items[i] ? s.items[i] : {}),
  }));

  return (
    <SectionWrapper id="servicios" className="bg-gray-50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#175c81' }}>
          {s.title}
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {s.subtitle}
        </p>
      </motion.div>

      <motion.ul
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto"
      >
        {items.map((service) => (
          <motion.li
            key={service.id}
            variants={item}
            whileHover={{ x: 4 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-4 py-4 px-4 rounded-lg border-b border-gray-200 last:border-b-0 md:[&:nth-last-child(-n+2)]:border-b-0 cursor-pointer transition-colors duration-200 hover:bg-gray-100"
          >
            <div className="flex-shrink-0" style={{ color: '#175c81' }}>
              {getServiceIcon(service.icon, 'w-10 h-10')}
            </div>
            <h3 className="text-lg font-bold" style={{ color: '#175c81' }}>
              {service.title}
            </h3>
          </motion.li>
        ))}
      </motion.ul>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mt-8"
      >
        <Link
          to="/servicios"
          className="inline-flex items-center px-6 py-3 rounded-lg font-medium text-white transition-colors hover:opacity-90"
          style={{ backgroundColor: '#2b6aac' }}
        >
          {s.cta}
        </Link>
      </motion.div>
    </SectionWrapper>
  );
}
