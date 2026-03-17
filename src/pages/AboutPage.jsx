import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { companyValues } from '../data/values';
import { numbersStats } from '../data/numbersStats';
import ValueIcon from '../components/ValueIcons';
import NumbersIcon from '../components/NumbersIcons';
import { useTranslations } from '../hooks/useTranslations';

export default function AboutPage() {
  const t = useTranslations();
  const ap = t.aboutPage || {};
  const hero = ap.hero || {};
  const iso = ap.iso || {};
  const policies = ap.policies || [];
  const values = ap.values || {};
  const numbers = ap.numbers || {};
  const valuesWithContent = companyValues.map((v, i) => ({
    ...v,
    ...(values.items && values.items[i] ? values.items[i] : {}),
  }));
  const numbersWithContent = numbersStats.map((n, i) => ({
    ...n,
    ...(numbers.items && numbers.items[i] ? numbers.items[i] : {}),
  }));
  return (
    <>
      {/* Hero - Dos columnas: texto + imagen con slogan */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Columna izquierda - Texto */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p
                className="text-sm font-medium uppercase tracking-wider mb-2"
                style={{ color: '#2eaccb' }}
              >
                {hero.subtitle}
              </p>
              <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#175c81' }}>
                {hero.title}
              </h1>
              <div
                className="w-24 h-1 mb-8"
                style={{ backgroundColor: '#2eaccb' }}
              />
              <p className="text-lg text-gray-700 leading-relaxed">
                {hero.description}
              </p>
            </motion.div>

            {/* Columna derecha - Imagen con overlay y slogan */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[400px] rounded-tr-2xl rounded-br-2xl overflow-hidden"
            >
              <img
                src="/edificio-nosotros.png"
                alt={hero.imageAlt}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 flex flex-col items-center justify-center p-8"
                style={{ backgroundColor: 'rgba(11, 31, 58, 0.75)' }}
              >
                <p className="text-2xl md:text-3xl font-bold text-white uppercase text-center leading-tight">
                  {hero.slogan1}
                </p>
                <p className="text-2xl md:text-3xl font-bold text-white uppercase text-center leading-tight mt-1">
                  {hero.slogan2}
                </p>
                <p className="text-lg md:text-xl text-white/90 mt-4 text-center">
                  {hero.slogan3}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Certificación ISO */}
      <SectionWrapper className="bg-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center" style={{ color: '#175c81' }}>
            {iso.title}
          </h2>
          <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">
            {iso.description}
          </p>

          <h3 className="text-xl font-bold mb-6" style={{ color: '#175c81' }}>
            {iso.policiesTitle}
          </h3>
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {policies.map((policy, index) => (
              <motion.div
                key={policy?.title || index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-xl border border-gray-200 bg-gray-50"
              >
                <h4 className="font-bold mb-2" style={{ color: '#2eaccb' }}>
                  {policy.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">{policy.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#"
              className="inline-flex items-center px-6 py-3 rounded-lg font-medium text-white transition-colors hover:opacity-90"
              style={{ backgroundColor: '#2b6aac' }}
            >
              {iso.ctaPolicy}
            </a>
            <a
              href="#"
              className="inline-flex items-center px-6 py-3 rounded-lg font-medium border-2 transition-colors hover:bg-gray-50"
              style={{ borderColor: '#2eaccb', color: '#175c81' }}
            >
              {iso.ctaCertificate}
            </a>
          </div>
        </motion.div>
      </SectionWrapper>

      {/* Nuestros Valores */}
      <SectionWrapper className="bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <p className="text-sm font-medium uppercase tracking-wider mb-1" style={{ color: '#2eaccb' }}>
              {values.subtitle}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: '#175c81' }}>
              {values.title}
            </h2>
            <div className="w-20 h-1 mt-2" style={{ backgroundColor: '#2eaccb' }} />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0">
            {valuesWithContent.slice(0, 8).map((value, index) => {
              const row = Math.floor(index / 3);
              const col = index % 3;
              const pattern = (row + col) % 4;
              const isDark = pattern === 0 || pattern === 2;
              const colors = [
                { bg: '#175c81', text: 'white', desc: 'text-white/90' },
                { bg: '#f9fafb', text: '#175c81', desc: 'text-gray-600' },
                { bg: '#0B1F3A', text: 'white', desc: 'text-white/90' },
                { bg: 'rgba(46, 172, 203, 0.12)', text: '#175c81', desc: 'text-gray-700' },
              ];
              const c = colors[pattern];
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                  className="p-6 flex flex-col cursor-default transition-shadow duration-300 hover:shadow-lg"
                  style={{ backgroundColor: c.bg }}
                >
                  <div className="mb-4">
                    <ValueIcon icon={value.icon} className="w-12 h-12" isLight={isDark} />
                  </div>
                  <h3 className="font-bold text-lg mb-2" style={{ color: c.text }}>
                    {value.title}
                  </h3>
                  <p className={`text-sm leading-relaxed ${c.desc}`}>
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              className="p-8 flex items-center justify-center bg-[#175c81] min-h-[180px] transition-shadow duration-300 hover:shadow-lg"
            >
              <p className="text-xl font-bold text-white text-center leading-tight">
                {values.slogan}
              </p>
            </motion.div>
          </div>
        </div>
      </SectionWrapper>

      {/* Nuestros Números */}
      <SectionWrapper className="bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <p className="text-sm font-medium uppercase tracking-wider mb-1" style={{ color: '#2eaccb' }}>
              {numbers.subtitle}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: '#175c81' }}>
              {numbers.title}
            </h2>
            <div className="w-20 h-1 mt-2" style={{ backgroundColor: '#2eaccb' }} />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {numbersWithContent.map((stat, index) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col"
              >
                <div className="aspect-square rounded-xl overflow-hidden mb-4">
                  <img
                    src={stat.image}
                    alt={stat.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mb-3">
                  <NumbersIcon icon={stat.icon} className="w-10 h-10" />
                </div>
                <p className="text-2xl md:text-3xl font-bold mb-1" style={{ color: '#175c81' }}>
                  {stat.value}
                </p>
                <p className="text-sm font-medium" style={{ color: '#2eaccb' }}>
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper className="bg-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <a
            href="/#contacto"
            className="inline-flex items-center px-8 py-4 rounded-lg font-medium text-white transition-colors hover:opacity-90"
            style={{ backgroundColor: '#2b6aac' }}
          >
            {ap.cta}
          </a>
        </motion.div>
      </SectionWrapper>
    </>
  );
}
