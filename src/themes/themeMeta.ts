/** Metadatos visuales de los temas, compartidos por Ajustes y la galería. */

export const SWATCHES: Partial<Record<string, string>> = {
  kawaii: '#ff6b6b',
  arcade: '#ff3d9a',
  zine: '#ff2e88',
  observatorio: '#c8a45c',
  dragon: '#b23a2e',
  herbario: '#3f6b52',
  kissaten: '#e89c3c',
  walkman: '#ff6a2b',
  tanabata: '#7fd7ff',
};

export const PREVIEWS: Partial<Record<string, [string, string, string]>> = {
  kawaii: ['#fff7f0', '#ffd1e8', '#1d1b2a'],
  arcade: ['#1b0f2b', '#ff3d9a', '#4de8ff'],
  zine: ['#f7f3ed', '#ff2e88', '#14100f'],
  observatorio: ['#0d1b2a', '#c8a45c', '#e7edf2'],
  dragon: ['#0e0d0b', '#b23a2e', '#efe4cc'],
  herbario: ['#dfe5d8', '#94ab8b', '#16342c'],
  kissaten: ['#1a120d', '#e89c3c', '#f3e7d3'],
  walkman: ['#e8ecf2', '#159e95', '#ff6a2b'],
  tanabata: ['#050a22', '#7fd7ff', '#e8f4ff'],
};

export const GLIFOS: Partial<Record<string, string>> = {
  kawaii: '◕',
  arcade: '★',
  zine: '✦',
  observatorio: '◎',
  dragon: '龍',
  herbario: '❧',
  kissaten: '◉',
  walkman: '▶',
  tanabata: '星',
};

/** Los temas oficiales, todos con vistas estructurales propias. */
export const TEMAS_PROPIOS = new Set([
  'kawaii',
  'arcade',
  'zine',
  'herbario',
  'dragon',
  'observatorio',
  'kissaten',
  'walkman',
  'tanabata',
]);
