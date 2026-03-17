import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { stats } from '../data/stats';
import { useTranslations } from '../hooks/useTranslations';

export default function Stats() {
  const t = useTranslations();
  const s = t.stats || {};
  const items = stats.map((stat, i) => ({
    ...stat,
    ...(s.items && s.items[i] ? s.items[i] : {}),
  }));
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-16 md:py-20 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
        >
          {items.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold mb-1" style={{ color: '#175c81' }}>
                {stat.value}
              </div>
              <div className="text-sm md:text-base font-medium" style={{ color: '#2eaccb' }}>
                {stat.suffix}
              </div>
              <p className="text-sm text-gray-500 mt-1">{stat.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
