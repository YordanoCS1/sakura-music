import type { ThemeMode } from '../types';

interface ThemedLoaderProps {
  theme: ThemeMode;
  etiqueta?: string;
  pequeno?: boolean;
}

/** Indicador de carga con el vocabulario visual de cada tema. */
const VARIANTES: Partial<Record<ThemeMode, string>> = {
  kawaii: 'petalo',
  arcade: 'petalo',
  zine: 'petalo',
};

export default function ThemedLoader({ theme, etiqueta, pequeno }: ThemedLoaderProps) {
  const variante = VARIANTES[theme] ?? 'petalo';
  return (
    <span
      className={`carga tema-${theme} carga-${variante} ${pequeno ? 'es-pequena' : ''}`}
      role="status"
      aria-live="polite"
    >
      <span className="carga-marca" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      {etiqueta && <span className="carga-texto">{etiqueta}</span>}
    </span>
  );
}
