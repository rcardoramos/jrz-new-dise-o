export default function NumbersIcon({ icon, className = 'w-10 h-10' }) {
  const stroke = '#175c81';
  const icons = {
    binoculars: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="24" r="6" />
        <circle cx="30" cy="24" r="6" />
        <path d="M24 18v-6l-4-4" />
        <path d="M24 18v-6l4-4" />
        <path d="M12 24H8M40 24h-4" />
      </svg>
    ),
    magnifier: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8" y="8" width="24" height="24" rx="2" />
        <path d="M16 20h8M16 26h6" />
        <circle cx="32" cy="32" r="8" />
        <path d="M36 36l4 4" />
      </svg>
    ),
    verified: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="10" y="14" width="20" height="20" rx="2" />
        <path d="M16 24l4 4 8-8" />
        <path d="M14 10h8l4 4" />
      </svg>
    ),
    cloud: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 32c-4 0-8-4-8-8s4-8 8-8c2 0 4 1 5 3" />
        <path d="M36 28c4 0 8-4 8-8s-4-8-8-8c-2 0-4 1-5 3" />
        <path d="M8 24h32c4 0 8 4 8 8s-4 8-8 8H8c-4 0-8-4-8-8s4-8 8-8z" />
        <path d="M20 36h8v4h-8z" />
        <path d="M22 36v-4M26 36v-4" />
      </svg>
    ),
  };
  return icons[icon] || null;
}
