import { peruMapPaths } from '../data/peruMapPaths';

/**
 * Mapa de Perú con paths de tu web (SimpleMaps)
 * - viewBox: ajusta si el mapa no se ve bien (revisa el SVG original)
 * - Para mapa completo: agrega los 24 paths en peruMapPaths.js
 */
export default function PeruMap({ className = '' }) {
  if (peruMapPaths.length === 0) return null;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 250 350"
      className={className}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <g fill="#2eaccb" fillOpacity="0.2" stroke="#2eaccb" strokeOpacity="0.4" strokeWidth="0.5">
        {peruMapPaths.map((region) => (
          <path
            key={region.id}
            id={region.id}
            d={region.d}
            fill={region.fill || '#2eaccb'}
            fillOpacity="0.15"
            stroke="#2eaccb"
            strokeOpacity="0.35"
          />
        ))}
      </g>
    </svg>
  );
}
