// Coordenadas para el mapa de Perú (viewBox 630x912)
// labelSide: 'right' = etiqueta a la derecha del marcador, 'left' = a la izquierda
// Evita superposición en zonas densas
export const ports = [
  // Costa norte
  { name: 'Zorritos', x: 13, y: 9, labelSide: 'right' },
  { name: 'Talara', x: 12, y: 14, labelSide: 'right' },
  { name: 'Paita', x: 12, y: 19, labelSide: 'right' },
  { name: 'Bayóvar', x: 13, y: 24, labelSide: 'right' },
  { name: 'Huarmey', x: 14, y: 28, labelSide: 'right' },
  { name: 'Chicama', x: 14, y: 32, labelSide: 'right' },
  { name: 'Chimbote', x: 15, y: 36, labelSide: 'right' },
  { name: 'Salaverry', x: 15, y: 40, labelSide: 'right' },
  // Costa centro (Lima)
  { name: 'Supe', x: 16, y: 46, labelSide: 'right' },
  { name: 'Huacho', x: 17, y: 50, labelSide: 'right' },
  { name: 'Chancay', x: 18, y: 54, labelSide: 'right' },
  { name: 'Callao', x: 19, y: 58, labelSide: 'right' },
  // Costa sur
  { name: 'Pisco', x: 20, y: 68, labelSide: 'right' },
  { name: 'Atico', x: 22, y: 78, labelSide: 'right' },
  { name: 'Mollendo', x: 23, y: 84, labelSide: 'right' },
  { name: 'Ilo', x: 24, y: 90, labelSide: 'right' },
  // Interior
  { name: 'Iquitos', x: 82, y: 16, labelSide: 'left' },
  { name: 'Yurimaguas', x: 72, y: 22, labelSide: 'left' },
  { name: 'Pucallpa', x: 75, y: 52, labelSide: 'left' },
  { name: 'Puno', x: 65, y: 88, labelSide: 'left' },
];
