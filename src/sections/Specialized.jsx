import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { specializedServices } from '../data/specializedServices';
import { getServiceIcon } from '../components/ServiceIcons';
import { useTranslations } from '../hooks/useTranslations';

export default function Specialized() {
  const t = useTranslations();
  const spec = t.specialized || {};
  const items = specializedServices.map((srv, i) => ({
    ...srv,
    ...(spec.items && spec.items[i] ? spec.items[i] : {}),
  }));
  return (
    <SectionWrapper className="bg-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#175c81' }}>
          {spec.title}
        </h2>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.15 },
          },
        }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
      >
        {items.map((service, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            whileHover={{ y: -4 }}
            className="flex flex-col p-6 rounded-xl bg-white border border-gray-200 shadow-md hover:shadow-lg hover:border-[#2eaccb]/30 transition-all duration-300 cursor-pointer"
          >
            <div className="flex-shrink-0 w-12 h-12 mb-4" style={{ color: '#2eaccb' }}>
              {getServiceIcon(service.icon, 'w-12 h-12')}
            </div>
            <h3 className="text-lg font-bold mb-2" style={{ color: '#175c81' }}>
              {service.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
