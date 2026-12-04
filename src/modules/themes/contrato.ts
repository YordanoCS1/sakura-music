/** Contrato que implementa cada tema propio (skin). */
import type { ReactNode } from 'react';
import type { AppTab, CarpetaDeBiblioteca, ScannedTrack } from '../../types';

export interface HomeSkinProps {
  trackCount: number;
  tracks: ScannedTrack[];
  getCoverSrc: (coverUrl: string | null) => string;
  onNavigate: (tab: AppTab) => void;
}

export interface LibrarySkinProps {
  vistaTracks: ScannedTrack[];
  total: number;
  activeTrack: ScannedTrack | null;
  getCoverSrc: (coverUrl: string | null) => string;
  /** Controles de alto nivel (todas, subir, elegir carpeta, lote, migas). */
  navCarpetas: ReactNode;
  /** Carpetas hijas del nivel actual; el tema decide cómo mostrarlas. */
  carpetas: CarpetaDeBiblioteca[];
  onAbrirCarpeta: (name: string) => void;
  vacio: ReactNode;
  acciones: (track: ScannedTrack) => ReactNode;
  /** Miniatura de portada ya resuelta por el componente compartido. */
  portadaDe: (track: ScannedTrack) => ReactNode;
  onPlayTrack: (track: ScannedTrack) => void;
  onPresentTrack?: (track: ScannedTrack) => void;
}
export type HomeSkin = (props: HomeSkinProps) => ReactNode;
export type LibrarySkin = (props: LibrarySkinProps) => ReactNode;

/** Un tema es un par de vistas autocontenidas, registradas por id. */
export interface ThemeSkin {
  Home: HomeSkin;
  Library: LibrarySkin;
}
