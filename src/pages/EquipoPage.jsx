import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import TeamCarousel from '../components/TeamCarousel';
import { leadershipTeam, adjustersTeam } from '../data/team';
import { useTranslations } from '../hooks/useTranslations';

export default function EquipoPage() {
  const t = useTranslations();
  const ep = t.equipoPage || {};
  const teamT = t.team || {};
  const leadershipWithContent = leadershipTeam.map((m, i) => ({
    ...m,
    title: teamT.leadership?.[i]?.title ?? m.title,
  }));
  const adjustersWithContent = adjustersTeam.map((m, i) => ({
    ...m,
    title: teamT.adjusters?.[i]?.title ?? m.title,
  }));
  return (
    <>
      {/* Equipo Directivo */}
      <SectionWrapper className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <p className="text-sm font-medium uppercase tracking-wider mb-1 text-gray-500">
              {ep.leadership?.subtitle}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: '#175c81' }}>
              {ep.leadership?.title}
            </h2>
            <div className="w-20 h-1 mt-2" style={{ backgroundColor: '#2eaccb' }} />
          </motion.div>

          <TeamCarousel members={leadershipWithContent} />
        </div>
      </SectionWrapper>

      {/* Equipo de Ajustadores */}
      <SectionWrapper className="bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <p className="text-sm font-medium uppercase tracking-wider mb-1 text-gray-500">
              {ep.adjusters?.subtitle}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: '#175c81' }}>
              {ep.adjusters?.title}
            </h2>
            <div className="w-20 h-1 mt-2" style={{ backgroundColor: '#2eaccb' }} />
          </motion.div>

          <TeamCarousel members={adjustersWithContent} />
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper className="bg-gray-50">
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
            {ep.cta}
          </a>
        </motion.div>
      </SectionWrapper>
    </>
  );
}
