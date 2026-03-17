import { motion } from 'framer-motion';
import { ports } from '../data/ports';
import { useTranslations } from '../hooks/useTranslations';

// Mapa Perú aspect 630/912 - coordenadas escaladas para alinear con el SVG
const MAP_WIDTH = 69; // 630/912 * 100
const LABEL_LEFT_X = -8;
const LABEL_RIGHT_X = 77;

export default function Coverage() {
  const t = useTranslations();
  const cov = t.coverage || {};
  return (
    <section
      id="cobertura"
      className="relative py-16 md:py-24 overflow-hidden"
      style={{ backgroundColor: '#0B1F3A' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[45%_55%] gap-12 lg:gap-16 items-center min-h-[500px]">
          {/* Panel izquierdo - Texto */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              <div
                className="h-px w-16 mb-6"
                style={{ backgroundColor: 'rgba(255,255,255,0.8)' }}
                aria-hidden="true"
              />
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white uppercase leading-tight tracking-tight">
                {cov.titleLine1}
                <br />
                {cov.titleLine2}
              </h2>
            </div>
            <p className="mt-8 md:mt-12 text-white/90 text-base md:text-lg leading-relaxed max-w-lg">
              {cov.description}
            </p>
          </motion.div>

          {/* Panel derecho - Mapa con líneas conectoras */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative w-full aspect-[630/912] max-h-[500px] lg:max-h-[600px] overflow-visible">
              {/* Mapa base - gris oscuro con divisiones (estilo referencia) */}
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/5/53/Blank_map_of_Peru.svg"
                alt=""
                className="absolute inset-0 w-full h-full object-contain"
                style={{
                  opacity: 0.5,
                  filter: 'brightness(0.4) contrast(1.2) grayscale(1)',
                }}
                aria-hidden="true"
              />

              {/* SVG overlay: líneas + marcadores abiertos + etiquetas */}
              <svg
                className="absolute inset-0 w-full h-full object-contain"
                viewBox="-15 0 99 100"
                preserveAspectRatio="xMidYMid meet"
              >
                {ports.map((port, index) => {
                  const labelX = port.labelSide === 'left' ? LABEL_LEFT_X : LABEL_RIGHT_X;
                  const markerX = (port.x / 100) * MAP_WIDTH;
                  const markerY = port.y;
                  return (
                    <motion.g
                      key={port.name}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.03 }}
                    >
                      {/* Línea conectora - celeste horizontal */}
                      <line
                        x1={markerX}
                        y1={markerY}
                        x2={labelX}
                        y2={markerY}
                        stroke="#2eaccb"
                        strokeWidth="0.6"
                        strokeOpacity="1"
                      />
                      {/* Marcador - círculo abierto (solo contorno) */}
                      <circle
                        cx={markerX}
                        cy={markerY}
                        r="1.2"
                        fill="none"
                        stroke="#2eaccb"
                        strokeWidth="0.5"
                      />
                      {/* Etiqueta - texto celeste */}
                      <text
                        x={labelX}
                        y={markerY}
                        dx={port.labelSide === 'left' ? 0.8 : -0.8}
                        textAnchor={port.labelSide === 'left' ? 'start' : 'end'}
                        dominantBaseline="middle"
                        fill="#2eaccb"
                        fontSize="2.8"
                        fontFamily="Inter, system-ui, sans-serif"
                        fontWeight="500"
                      >
                        {port.name}
                      </text>
                    </motion.g>
                  );
                })}
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
