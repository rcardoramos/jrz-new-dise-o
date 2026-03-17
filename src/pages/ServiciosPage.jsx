import { useRef } from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import DivisionIcon from '../components/DivisionIcons';
import { getServiceIcon } from '../components/ServiceIcons';
import {
  divisionesOperativas,
  prevencionProcesos,
  riesgosSubservicios,
  unidadesApoyo,
} from '../data/serviciosPage';
import { services } from '../data/services';
import { specializedServices } from '../data/specializedServices';
import { useTranslations } from '../hooks/useTranslations';

export default function ServiciosPage() {
  const t = useTranslations();
  const sp = t.serviciosPage || {};
  const divisionesWithContent = divisionesOperativas.map((d, i) => ({
    ...d,
    ...(sp.divisiones && sp.divisiones[i] ? sp.divisiones[i] : {}),
  }));
  const prevencionProcesosWithContent = prevencionProcesos.map((p, i) => ({
    ...p,
    title: sp.prevencion?.processes?.[i] ?? p.title,
  }));
  const riesgosSubWithContent = riesgosSubservicios.map((s, i) => ({
    ...s,
    title: sp.riesgos?.subservices?.[i] ?? s.title,
  }));
  const unidadesWithContent = unidadesApoyo.map((u, i) => ({
    ...u,
    title: sp.unidades?.items?.[i] ?? u.title,
  }));
  const servicesWithContent = services.map((s, i) => ({
    ...s,
    ...(t.services?.items?.[i] || {}),
  }));
  const specializedWithContent = specializedServices.map((s, i) => ({
    ...s,
    ...(t.specialized?.items?.[i] || {}),
  }));
  const prevencionRef = useRef(null);
  const siniestrosRef = useRef(null);
  const recuperosRef = useRef(null);
  const riesgosRef = useRef(null);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const refs = {
    prevencion: prevencionRef,
    siniestros: siniestrosRef,
    recuperos: recuperosRef,
    riesgos: riesgosRef,
  };

  return (
    <>
      {/* Hero */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#2eaccb] font-medium uppercase tracking-wider mb-2"
          >
            {sp.hero?.subtitle}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: '#175c81' }}
          >
            {sp.hero?.title}
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1 mx-auto mb-6"
            style={{ backgroundColor: '#2eaccb' }}
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            {sp.hero?.description}
          </motion.p>
        </div>
      </section>

      {/* Divisiones Operativas */}
      <SectionWrapper className="bg-gray-50">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-sm font-medium uppercase tracking-wider mb-1" style={{ color: '#2eaccb' }}>
            {sp.operativas?.subtitle}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ color: '#175c81' }}>
            {sp.operativas?.title}
          </h2>
          <div className="w-20 h-1 mt-2" style={{ backgroundColor: '#2eaccb' }} />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {divisionesWithContent.map((div, index) => (
            <motion.div
              key={div.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
            >
              <div className="mb-4" style={{ color: '#175c81' }}>
                <DivisionIcon icon={div.icon} className="w-12 h-12" />
              </div>
              <h3 className="font-bold text-lg mb-3" style={{ color: '#175c81' }}>
                {div.title}
              </h3>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">{div.description}</p>
              <button
                type="button"
                onClick={() => scrollToSection(refs[div.id])}
                className="w-full py-2.5 rounded-lg font-medium text-white text-sm transition-colors hover:opacity-90"
                style={{ backgroundColor: '#2b6aac' }}
              >
                {sp.operativas?.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* Prevención de pérdidas - Detalle */}
      <section ref={prevencionRef} className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-sm font-medium uppercase tracking-wider mb-1 text-gray-500">
                {sp.sectionLabel}
              </p>
              <h2 className="text-3xl font-bold mb-4" style={{ color: '#175c81' }}>
                {sp.prevencion?.title}
              </h2>
              <div className="w-24 h-1 mb-6" style={{ backgroundColor: '#2eaccb' }} />
              <p className="text-gray-600 leading-relaxed mb-4">
                {sp.prevencion?.description}
              </p>
              <p className="font-medium text-gray-700">{sp.prevencion?.processesLabel}</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="border-2 rounded-xl p-6"
              style={{ borderColor: '#2eaccb', backgroundColor: 'rgba(46, 172, 203, 0.05)' }}
            >
              <ul className="space-y-4">
                {prevencionProcesosWithContent.map((proc, i) => (
                  <li key={proc.title} className="flex items-center gap-4">
                    <div style={{ color: '#175c81' }}>
                      <DivisionIcon icon={proc.icon} className="w-8 h-8 flex-shrink-0" />
                    </div>
                    <span className="font-medium text-gray-700">{proc.title}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
        </div>
      </section>

      {/* Sinistros - Detalle */}
      <section ref={siniestrosRef} className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
              <p className="text-sm font-medium uppercase tracking-wider mb-1 text-gray-500">
                {sp.sectionLabel}
              </p>
            <h2 className="text-3xl font-bold mb-6" style={{ color: '#175c81' }}>
              {sp.siniestros?.title}
            </h2>
            <div className="w-24 h-1 mb-6" style={{ backgroundColor: '#2eaccb' }} />
            <p className="text-gray-600 leading-relaxed">
              {sp.siniestros?.description}
            </p>
          </motion.div>
        </div>
        </div>
      </section>

      {/* Recuperos y Salvamento - Detalle */}
      <section ref={recuperosRef} className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <p className="text-sm font-medium uppercase tracking-wider mb-1 text-gray-500">
              {sp.sectionLabel}
            </p>
            <h2 className="text-3xl font-bold mb-4" style={{ color: '#175c81' }}>
              {sp.recuperos?.title}
            </h2>
            <div className="w-24 h-1 mb-6" style={{ backgroundColor: '#2eaccb' }} />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex gap-4"
            >
              <div className="flex-shrink-0" style={{ color: '#175c81' }}>
                <DivisionIcon icon="legal" className="w-12 h-12" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2" style={{ color: '#175c81' }}>
                  {sp.recuperos?.recoveryTitle}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {sp.recuperos?.recoveryDesc}
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex gap-4"
            >
              <div className="flex-shrink-0" style={{ color: '#175c81' }}>
                <DivisionIcon icon="recovery" className="w-12 h-12" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2" style={{ color: '#175c81' }}>
                  {sp.recuperos?.salvageTitle}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {sp.recuperos?.salvageDesc}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
        </div>
      </section>

      {/* Gerenciamiento de Riesgos - Detalle */}
      <section ref={riesgosRef} className="py-16 md:py-24 bg-[#175c81]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-white"
            >
              <p className="text-sm font-medium uppercase tracking-wider mb-1 text-white/80">
                {sp.sectionLabel}
              </p>
              <h2 className="text-3xl font-bold mb-4">{sp.riesgos?.title}</h2>
              <div className="w-24 h-1 mb-6 bg-[#2eaccb]" />
              <p className="text-white/90 leading-relaxed">
                {sp.riesgos?.description}
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="border-2 rounded-xl p-6 bg-white/10 border-white/30"
            >
              <ul className="space-y-4">
                {riesgosSubWithContent.map((sub, i) => (
                  <li key={sub.title} className="flex items-center gap-4 text-white">
                    <DivisionIcon icon={sub.icon} className="w-8 h-8 flex-shrink-0" isLight />
                    <span className="font-medium">{sub.title}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
        </div>
      </section>

      {/* Servicios Marítimos (detallados) */}
      <SectionWrapper className="bg-gray-50">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#175c81' }}>
            {sp.maritime?.title}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {sp.maritime?.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {servicesWithContent.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="flex gap-4 p-6 bg-white rounded-xl shadow-sm border border-gray-100"
            >
              <div className="flex-shrink-0" style={{ color: '#175c81' }}>
                {getServiceIcon(service.icon, 'w-10 h-10')}
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2" style={{ color: '#175c81' }}>
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* Servicios Especializados (cards) */}
      <SectionWrapper className="bg-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#175c81' }}>
            {sp.specialized?.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {specializedWithContent.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="flex flex-col p-6 rounded-xl bg-white border border-gray-200 shadow-md"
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
        </div>
      </SectionWrapper>

      {/* Unidades de Apoyo */}
      <SectionWrapper className="bg-gray-50">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: '#175c81' }}>
            {sp.unidades?.title}
          </h2>
          <p className="text-gray-600">{sp.unidades?.subtitle}</p>
          <div className="w-20 h-1 mt-2" style={{ backgroundColor: '#2eaccb' }} />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
          {unidadesWithContent.map((unit, index) => (
            <motion.div
              key={unit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={`p-6 rounded-xl flex flex-col items-center text-center ${
                unit.bgBlue ? 'bg-[#175c81] text-white' : 'bg-white border border-gray-200'
              }`}
            >
              <div className={`mb-3 ${unit.bgBlue ? 'text-white' : ''}`} style={!unit.bgBlue ? { color: '#175c81' } : {}}>
                <DivisionIcon icon={unit.icon} className="w-10 h-10" isLight={unit.bgBlue} />
              </div>
              <p className={`text-sm font-medium ${unit.bgBlue ? 'text-white' : 'text-gray-700'}`}>
                {unit.title}
              </p>
            </motion.div>
          ))}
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
            {sp.cta}
          </a>
        </motion.div>
      </SectionWrapper>
    </>
  );
}
