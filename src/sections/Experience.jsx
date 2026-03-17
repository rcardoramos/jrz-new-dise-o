import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { experienceItems } from '../data/experience';
import { useTranslations } from '../hooks/useTranslations';

export default function Experience() {
  const t = useTranslations();
  const expT = t.experience || {};
  const items = experienceItems.map((item, i) => ({
    ...item,
    ...(expT.items && expT.items[i] ? expT.items[i] : {}),
  }));
  return (
    <SectionWrapper id="experiencia" className="bg-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#175c81' }}>
          {expT.title}
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {expT.subtitle}
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {items.map((exp, index) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative pl-8 border-l-2 pb-8 last:pb-0"
            style={{ borderColor: '#2eaccb' }}
          >
            <div
              className="absolute left-0 top-0 w-4 h-4 rounded-full -translate-x-[9px]"
              style={{ backgroundColor: '#2eaccb' }}
            />
            {exp.value && (
              <div className="text-2xl font-bold mb-1" style={{ color: '#175c81' }}>
                {exp.value}
              </div>
            )}
            <h3 className="text-lg font-semibold mb-2" style={{ color: '#175c81' }}>
              {exp.title}
            </h3>
            <p className="text-gray-600">{exp.description}</p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
