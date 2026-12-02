import type { AppTab, ScannedTrack, ThemeMode } from '../types';
import { skinDe } from '../modules/themes/registry';

interface ThemeHomeProps {
  theme: ThemeMode;
  trackCount: number;
  tracks: ScannedTrack[];
  getCoverSrc: (coverUrl: string | null) => string;
  onNavigate: (tab: AppTab) => void;
}

/** Fachada: cada tema propio es un skin registrado con su Home. */
export default function ThemeHome({
  theme,
  trackCount,
  tracks,
  getCoverSrc,
  onNavigate,
}: ThemeHomeProps) {
  const Home = skinDe(theme).Home;
  return (
    <Home
      trackCount={trackCount}
      tracks={tracks}
      getCoverSrc={getCoverSrc}
      onNavigate={onNavigate}
    />
  );
}
