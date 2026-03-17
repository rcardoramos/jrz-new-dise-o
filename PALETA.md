# Paleta de Colores - J.R.Z. Ajustadores

## Modo Light

### Colores primarios (marca)
| Nombre | Hex | Uso |
|--------|-----|-----|
| Navy / Fondo oscuro | `#0B1F3A` | Hero gradient, footer, overlays, botones carousel |
| Primary Dark | `#175c81` | Títulos, textos principales, iconos |
| Primary Main | `#2eaccb` | Acentos, highlights, badges, subrayados |
| Primary Accent | `#2b6aac` | Botones principales (Contáctanos, Más información) |
| Primary Hover | `#2389a8` | Hover en enlaces y botones |

### Fondos
| Nombre | Hex / Clase | Uso |
|--------|-------------|-----|
| Blanco | `#ffffff` / `bg-white` | Secciones principales, cards |
| Gris claro | `#f9fafb` / `bg-gray-50` | Secciones alternadas |
| Gris suave | `#f3f4f6` / `bg-gray-100` | Cards, valores alternados |

### Texto
| Nombre | Hex / Clase | Uso |
|--------|-------------|-----|
| Texto principal | `#374151` / `text-gray-700` | Body, párrafos |
| Texto secundario | `#4b5563` / `text-gray-600` | Descripciones |
| Texto terciario | `#6b7280` / `text-gray-500` | Subtítulos, metadata |
| Texto suave | `#9ca3af` / `text-gray-400` | Footer secundario |
| Sobre oscuro | `#ffffff` | Hero, footer, secciones navy |
| Sobre oscuro suave | `#e5e7eb` / `text-gray-200` | Hero subtítulo |

### Bordes
| Nombre | Hex / Clase |
|--------|-------------|
| Borde estándar | `#e5e7eb` / `border-gray-200` |
| Borde suave | `#f3f4f6` / `border-gray-100` |

### Overlays y especiales
| Uso | Valor |
|-----|-------|
| Caja acento suave | `rgba(46, 172, 203, 0.05)` |
| Overlay imagen | `rgba(11, 31, 58, 0.75)` |
| Overlay blog | `rgba(11, 31, 58, 0.4)` |

---

## Modo Dark (propuesta sólida)

> **Nota clave:** En dark, el celeste deja de ser "acento" y pasa a ser protagonista.

### Colores primarios (marca en dark)
| Nombre | Hex | Uso |
|--------|-----|-----|
| Dark Base | `#020617` | Fondo general (más profundo que navy) |
| Navy Dark | `#0B1F3A` | Secciones destacadas, hero |
| Primary Dark | `#2eaccb` | Títulos principales (se invierte el rol) |
| Primary Main | `#38bdf8` | Acentos más brillantes |
| Primary Accent | `#3b82f6` | Botones principales |
| Primary Hover | `#60a5fa` | Hover |

### Fondos
| Nombre | Hex / Clase | Uso |
|--------|-------------|-----|
| Fondo principal | `#020617` / bg-slate-950 | Body |
| Fondo secundario | `#0B1220` / bg-slate-900 | Secciones |
| Fondo cards | `#111827` / bg-gray-900 | Cards |
| Fondo elevado | `#1f2937` / bg-gray-800 | Hover / modales |

### Texto
| Nombre | Hex / Clase | Uso |
|--------|-------------|-----|
| Texto principal | `#e5e7eb` / text-gray-200 | Body |
| Texto secundario | `#cbd5e1` / text-gray-300 | Descripciones |
| Texto terciario | `#9ca3af` / text-gray-400 | Metadata |
| Texto suave | `#6b7280` / text-gray-500 | Footer |
| Texto sobre accent | `#020617` | Texto en botones claros |

### Bordes
| Nombre | Hex / Clase |
|--------|-------------|
| Borde estándar | `#1f2937` / border-gray-800 |
| Borde suave | `#111827` / border-gray-900 |

### Overlays
| Uso | Valor |
|-----|-------|
| Overlay imagen | `rgba(2, 6, 23, 0.85)` |
| Overlay hero | `rgba(11, 31, 58, 0.8)` |
| Caja acento | `rgba(56, 189, 248, 0.08)` |

---

## Variables CSS (index.css)

Las variables se aplican automáticamente según el tema:

| Variable | Light | Dark |
|----------|-------|------|
| `--bg-primary` | #ffffff | #020617 |
| `--bg-secondary` | #f9fafb | #0B1220 |
| `--bg-tertiary` | #f3f4f6 | #111827 |
| `--bg-elevated` | - | #1f2937 |
| `--text-primary` | #374151 | #e5e7eb |
| `--text-secondary` | #4b5563 | #cbd5e1 |
| `--text-tertiary` | #6b7280 | #9ca3af |
| `--text-muted` | #9ca3af | #6b7280 |
| `--border-color` | #e5e7eb | #1f2937 |
| `--border-light` | #f3f4f6 | #111827 |
| `--card-bg` | #ffffff | #111827 |
| `--nav-scrolled-bg` | rgba(255,255,255,0.8) | rgba(2,6,23,0.95) |
| `--primary-dark` | - | #2eaccb |
| `--primary-main` | - | #38bdf8 |
| `--primary-accent` | - | #3b82f6 |
| `--primary-hover` | - | #60a5fa |
| `--text-on-accent` | - | #020617 |

### Clases de tema (para sustituir inline styles)
- `.theme-title` → títulos (#175c81 / #2eaccb en dark)
- `.theme-accent` → acentos (#2eaccb / #38bdf8 en dark)
- `.theme-accent-bg` → fondos de acento (#2eaccb / #38bdf8 en dark)
- `.theme-btn` → botones (#2b6aac / #3b82f6 en dark)
