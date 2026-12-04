import type { ThemeMode, ThemeOption } from '../types';

export const TEMAS_CON_VISTAS_PROPIAS: ThemeMode[] = [
  'kawaii',
  'arcade',
  'zine',
  'herbario',
  'dragon',
  'observatorio',
];

export const TEMAS_DISPONIBLES: ThemeOption[] = [
  { id: 'kawaii', nombre: 'Kawaii', descripcion: 'Reproductor tamagotchi con pantalla LCD' },
  { id: 'arcade', nombre: 'Kawaii Arcade', descripcion: 'Máquina de jugar: neón y cartuchos' },
  { id: 'zine', nombre: 'Zine Pastel', descripcion: 'Fanzine de recortes y tipografía gigante' },
  {
    id: 'herbario',
    nombre: 'Herbario',
    descripcion: 'Pliegos prensados y fichas de un herbario sonoro',
  },
  {
    id: 'dragon',
    nombre: 'Dragón chino',
    descripcion: 'Tinta, cinabrio y oro: un dragón que envuelve la interfaz',
  },
  {
    id: 'observatorio',
    nombre: 'Observatorio',
    descripcion: 'Latón y carta estelar: la biblioteca es una constelación',
  },
];

export const THEME_GLOWS: Record<
  string,
  { glow1: string; glow2: string; accent: string; badge: string }
> = {
  kawaii: {
    glow1: 'bg-pink-300/25',
    glow2: 'bg-emerald-300/20',
    accent: 'from-pink-400 to-emerald-300',
    badge: 'bg-pink-400/10 text-pink-100 border-pink-300/30',
  },
  arcade: {
    glow1: 'bg-fuchsia-600/30',
    glow2: 'bg-cyan-400/20',
    accent: 'from-fuchsia-600 to-cyan-400',
    badge: 'bg-fuchsia-500/15 text-cyan-100 border-fuchsia-400/30',
  },
  zine: {
    glow1: 'bg-pink-500/25',
    glow2: 'bg-blue-500/20',
    accent: 'from-pink-500 to-blue-500',
    badge: 'bg-pink-500/15 text-neutral-900 border-neutral-900/30',
  },
  herbario: {
    glow1: 'bg-emerald-100/25',
    glow2: 'bg-stone-400/15',
    accent: 'from-emerald-800 to-lime-700',
    badge: 'bg-emerald-900/10 text-emerald-950 border-emerald-800/25',
  },
  dragon: {
    glow1: 'bg-amber-500/25',
    glow2: 'bg-red-600/20',
    accent: 'from-amber-400 to-red-600',
    badge: 'bg-amber-500/15 text-amber-100 border-amber-500/30',
  },
  observatorio: {
    glow1: 'bg-yellow-500/25',
    glow2: 'bg-sky-600/20',
    accent: 'from-yellow-400 to-sky-500',
    badge: 'bg-yellow-500/15 text-yellow-100 border-yellow-500/30',
  },
};
