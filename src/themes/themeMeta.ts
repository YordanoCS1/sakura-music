/** Metadatos visuales de los temas, compartidos por Ajustes y la galería. */

export const SWATCHES: Partial<Record<string, string>> = {
  kawaii: '#ff6b6b',
  arcade: '#ff3d9a',
  zine: '#ff2e88',
  observatorio: '#c8a45c',
  dragon: '#c9a227',
  herbario: '#3f6b52',
};

export const PREVIEWS: Partial<Record<string, [string, string, string]>> = {
  kawaii: ['#fff7f0', '#ffd1e8', '#1d1b2a'],
  arcade: ['#1b0f2b', '#ff3d9a', '#4de8ff'],
  zine: ['#f7f3ed', '#ff2e88', '#14100f'],
  observatorio: ['#0d1b2a', '#c8a45c', '#e7edf2'],
  dragon: ['#111413', '#c9a227', '#f2ead8'],
  herbario: ['#dfe5d8', '#94ab8b', '#16342c'],
};

export const GLIFOS: Partial<Record<string, string>> = {
  kawaii: '◕',
  arcade: '★',
  zine: '✦',
  observatorio: '◎',
  dragon: '龍',
  herbario: '❧',
};

/** Los temas oficiales, todos con vistas estructurales propias. */
export const TEMAS_PROPIOS = new Set([
  'kawaii',
  'arcade',
  'zine',
  'herbario',
  'dragon',
  'observatorio',
]);
