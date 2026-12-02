/** Metadatos visuales de los temas, compartidos por Ajustes y la galería. */

export const SWATCHES: Partial<Record<string, string>> = {
  kawaii: '#ff6b6b',
  arcade: '#ff3d9a',
  zine: '#ff2e88',
};

export const PREVIEWS: Partial<Record<string, [string, string, string]>> = {
  kawaii: ['#fff7f0', '#ffd1e8', '#1d1b2a'],
  arcade: ['#1b0f2b', '#ff3d9a', '#4de8ff'],
  zine: ['#f7f3ed', '#ff2e88', '#14100f'],
};

export const GLIFOS: Partial<Record<string, string>> = {
  kawaii: '◕',
  arcade: '★',
  zine: '✦',
};

/** Los tres temas oficiales, todos con vistas estructurales propias. */
export const TEMAS_PROPIOS = new Set(['kawaii', 'arcade', 'zine']);
