const iconColor = '#175c81';

export function MaritimeIcon({ className = 'w-12 h-12' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 32h32v4H8z" />
      <path d="M24 32V16l-8-8H8v24" />
      <path d="M24 16h8l8 16" />
      <path d="M16 24h16" />
    </svg>
  );
}

export function DocumentIcon({ className = 'w-12 h-12' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 8h16l8 8v24H12V8z" />
      <path d="M28 8v8h8" />
      <path d="M16 20h16" />
      <path d="M16 28h12" />
    </svg>
  );
}

export function ToolsIcon({ className = 'w-12 h-12' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 18L8 28l4 4 10-10" />
      <path d="M30 14l4-4 6 6-4 4" />
      <path d="M22 26l10-10 4 4-10 10" />
    </svg>
  );
}

export function ChartIcon({ className = 'w-12 h-12' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 36V24h8v12" />
      <path d="M20 36V16h8v20" />
      <path d="M32 36V12h8v24" />
      <path d="M8 24L24 8l16 16" />
    </svg>
  );
}

export function CarenaIcon({ className = 'w-12 h-12' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 28c0-8 8-16 16-16s16 8 16 16" />
      <path d="M8 28h32v8H8z" />
      <path d="M16 36v4h16v-4" />
    </svg>
  );
}

export function RemolqueIcon({ className = 'w-12 h-12' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 28h12l4-8h12l4 8h4" />
      <path d="M12 28V20a2 2 0 012-2h8a2 2 0 012 2v8" />
      <circle cx="14" cy="36" r="2" />
      <circle cx="34" cy="36" r="2" />
      <path d="M36 28h4" />
    </svg>
  );
}

export function ConditionIcon({ className = 'w-12 h-12' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 8v32" />
      <path d="M16 16l8-8 8 8" />
      <path d="M16 32l8 8 8-8" />
      <circle cx="24" cy="24" r="4" />
    </svg>
  );
}

export function ConstructionIcon({ className = 'w-12 h-12' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 40V24l12-12 12 12 8 8V40" />
      <path d="M20 40V28h8v12" />
      <path d="M8 24h32" />
    </svg>
  );
}

export function AuditIcon({ className = 'w-12 h-12' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 8h20l4 4v28H12V8z" />
      <path d="M16 20h16" />
      <path d="M16 28h12" />
      <path d="M16 36h8" />
      <path d="M28 8v8h8" />
    </svg>
  );
}

export function ConsultingIcon({ className = 'w-12 h-12' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="24" cy="24" r="12" />
      <path d="M24 18v4" />
      <path d="M24 26v2" />
      <path d="M24 14a2 2 0 012 2" />
    </svg>
  );
}

export function ValuationIcon({ className = 'w-12 h-12' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h24" />
      <path d="M12 28h24" />
      <path d="M24 12v24" />
      <path d="M18 18l6-6 6 6" />
      <path d="M18 30l6 6 6-6" />
    </svg>
  );
}

export function ShieldIcon({ className = 'w-12 h-12' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 4L6 12v12c0 12 10 18 18 22 8-4 18-10 18-22V12L24 4z" />
    </svg>
  );
}

export function getServiceIcon(iconName, className) {
  const icons = {
    maritime: MaritimeIcon,
    document: DocumentIcon,
    tools: ToolsIcon,
    chart: ChartIcon,
    carena: CarenaIcon,
    remolque: RemolqueIcon,
    condition: ConditionIcon,
    construction: ConstructionIcon,
    audit: AuditIcon,
    consulting: ConsultingIcon,
    valuation: ValuationIcon,
    shield: ShieldIcon,
  };
  const Icon = icons[iconName];
  return Icon ? <Icon className={className} /> : null;
}
