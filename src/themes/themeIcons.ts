import type { AppTab } from '../types';

/**
 * Cada tema usa su propio conjunto de cinco glifos para la navegación.
 * Se mantienen caracteres (no imágenes) para que hereden color y tipografía
 * del tema y no necesiten assets extra.
 */
export const ICONOS_TEMA: Record<string, Record<AppTab, string>> = {
  kawaii: {
    home: '◕',
    library: '♫',
    search: '⌕',
    queue: '☁',
    settings: '⚙',
    playlists: '♬',
    stats: '◉',
  },
  arcade: {
    home: '★',
    library: '▣',
    search: '⌕',
    queue: '≡',
    settings: '⚙',
    playlists: '♫',
    stats: '◈',
  },
  zine: {
    home: '✦',
    library: '▤',
    search: '⌕',
    queue: '≡',
    settings: '✎',
    playlists: '♫',
    stats: '✷',
  },
  herbario: {
    home: '❧',
    library: '❦',
    search: '⌕',
    queue: '≡',
    settings: '⚙',
    playlists: '♫',
    stats: '◈',
  },
  dragon: {
    home: '龍',
    library: '卷',
    search: '⌕',
    queue: '珠',
    settings: '⚙',
    playlists: '乐',
    stats: '◎',
  },
  observatorio: {
    home: '◎',
    library: '✷',
    search: '⌕',
    queue: '≡',
    settings: '⚙',
    playlists: '♫',
    stats: '◈',
  },
  kissaten: {
    home: '◉',
    library: '◎',
    search: '⌕',
    queue: '≡',
    settings: '⚙',
    playlists: '♫',
    stats: '◈',
  },
  walkman: {
    home: '▶',
    library: '▭',
    search: '⌕',
    queue: '≡',
    settings: '⚙',
    playlists: '♫',
    stats: '◈',
  },
  tanabata: {
    home: '星',
    library: '願',
    search: '⌕',
    queue: '≡',
    settings: '⚙',
    playlists: '♫',
    stats: '✧',
  },
};

/** Estilo tipográfico de los glifos, por tema. */
export const ESTILO_ICONOS: Record<string, 'kanji' | 'symbol' | 'mono'> = {
  kawaii: 'symbol',
  arcade: 'symbol',
  zine: 'symbol',
  herbario: 'symbol',
  dragon: 'kanji',
  observatorio: 'symbol',
  kissaten: 'symbol',
  walkman: 'mono',
  tanabata: 'kanji',
};

export function iconosDe(tema: string): Record<AppTab, string> {
  return ICONOS_TEMA[tema] ?? ICONOS_TEMA.space;
}

export function estiloIconos(tema: string): 'kanji' | 'symbol' | 'mono' {
  return ESTILO_ICONOS[tema] ?? 'symbol';
}
