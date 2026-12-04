import type { HomeSkinProps } from '../../contrato';

/** Home de Herbario: una ficha de colección con su ejemplar prensado. */
export default function HerbarioHome({
  trackCount,
  tracks,
  getCoverSrc,
  onNavigate,
}: HomeSkinProps) {
  const primera = tracks[0];

  return (
    <section className="herbario-home" aria-labelledby="herbario-titulo">
      <div className="herbario-home-copia">
        <h1 id="herbario-titulo">Cada canción, un ejemplar.</h1>
        <p className="herbario-intro">
          Un herbario de música: cada pista se guarda como un pliego con su título, su intérprete y
          su portada. Abra los cajones y conserve lo que suene.
        </p>
        <div className="herbario-acciones">
          <button type="button" onClick={() => onNavigate('library')}>
            Abrir el herbario
          </button>
          <button type="button" onClick={() => onNavigate('search')}>
            Buscar un ejemplar
          </button>
        </div>
        <dl className="herbario-datos">
          <div>
            <dt>Ejemplares</dt>
            <dd>{trackCount}</dd>
          </div>
          <div>
            <dt>Última entrada</dt>
            <dd>{primera?.title ?? 'Sin registrar'}</dd>
          </div>
        </dl>
      </div>

      <div className="herbario-especimen">
        <div className="herbario-sello" aria-hidden="true">
          <span>Herbarium</span>
          <span>sonorum</span>
        </div>
        <svg viewBox="0 0 420 420" role="img" aria-label="Rama y hojas prensadas en un pliego">
          <ellipse cx="210" cy="214" rx="148" ry="158" fill="#cddcc5" opacity="0.4" />
          <g fill="#94ab8b" stroke="#16342c" strokeWidth="2">
            <path d="M148 214c-30-14-40-40-32-62 27 3 46 27 32 62Z" />
            <path d="M266 176c28-18 36-44 26-65-26 6-42 32-26 65Z" />
            <path d="M156 286c-30-6-46-28-44-51 28 1 50 21 44 51Z" />
            <path d="M254 260c30-8 48-29 47-52-28 2-51 22-47 52Z" />
            <path d="M196 132c-18-22-16-46-3-62 20 11 27 36 3 62Z" />
          </g>
          <g fill="none" stroke="#16342c" strokeWidth="2.4" strokeLinecap="round">
            <path d="M212 374c-10-78 4-158-12-248" />
            <path d="M203 318c-26-18-39-38-47-64" />
            <path d="M207 274c28-19 42-39 47-66" />
            <path d="M198 230c-26-14-36-32-42-54" />
            <path d="M201 188c24-16 35-35 39-56" />
            <path d="M199 146c-14-15-18-31-17-49" />
          </g>
          <g fill="#8b2e2c">
            <circle cx="200" cy="104" r="7" />
            <circle cx="188" cy="92" r="5" />
            <circle cx="213" cy="94" r="5" />
          </g>
          <g stroke="#16342c" strokeWidth="1.2" fill="none" opacity="0.65">
            <path d="M120 350h180" />
            <path d="M132 358h156" />
          </g>
        </svg>
        {primera?.cover_url && (
          <div className="herbario-muestra">
            <img src={getCoverSrc(primera.cover_url)} alt="" width={120} height={120} />
          </div>
        )}
        <p className="herbario-pie">Pliego I · guardado en este equipo</p>
      </div>
    </section>
  );
}
