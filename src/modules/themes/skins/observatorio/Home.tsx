import type { HomeSkinProps } from '../../contrato';

/** Home de Observatorio: un astrolabio de latón y una carta estelar. */
export default function ObservatorioHome({
  trackCount,
  tracks,
  getCoverSrc,
  onNavigate,
}: HomeSkinProps) {
  const primera = tracks[0];

  return (
    <section className="observatorio-home" aria-labelledby="observatorio-titulo">
      <div className="observatorio-copia">
        <p className="observatorio-coordenadas" aria-hidden="true">
          25° 42' N · 140° 12' E
        </p>
        <h1 id="observatorio-titulo">Cada pista, su coordenada.</h1>
        <p className="observatorio-intro">
          Un observatorio de música: cada canción brilla en el cielo con su propia marca de latón.
          Gira la carta para localizar la que suena.
        </p>
        <div className="observatorio-acciones">
          <button type="button" onClick={() => onNavigate('library')}>
            Abrir el catálogo
          </button>
          <button type="button" onClick={() => onNavigate('search')}>
            Buscar en el cielo
          </button>
        </div>
        <dl className="observatorio-datos">
          <div>
            <dt>Estrellas</dt>
            <dd>{trackCount}</dd>
          </div>
          <div>
            <dt>Brilla ahora</dt>
            <dd>{primera?.title ?? 'Sin localizar'}</dd>
          </div>
        </dl>
      </div>

      <div className="observatorio-arte">
        <svg viewBox="0 0 240 240" role="img" aria-label="Astrolabio de latón">
          {/* Campo estelar y constelación */}
          <g fill="#e7edf2" opacity="0.7">
            <circle cx="28" cy="36" r="1.4" />
            <circle cx="52" cy="22" r="1" />
            <circle cx="206" cy="40" r="1.6" />
            <circle cx="218" cy="76" r="1" />
            <circle cx="34" cy="196" r="1.5" />
            <circle cx="64" cy="214" r="1" />
          </g>
          <path
            d="M28 36 L52 22 L86 42 M206 40 L218 76"
            fill="none"
            stroke="#5a82a8"
            strokeWidth="0.9"
            strokeDasharray="3 3"
            opacity="0.65"
          />
          {/* Anillos del astrolabio */}
          <g fill="none" stroke="#c8a45c" strokeWidth="1.5">
            <circle cx="116" cy="116" r="88" strokeDasharray="2 6" opacity="0.6" />
            <circle cx="116" cy="116" r="78" />
            <circle cx="116" cy="116" r="56" />
            <circle cx="116" cy="116" r="30" />
            <path d="M116 20 v192 M20 116 h192" />
            <path d="M54 54 l124 124 M178 54 L54 178" opacity=".45" />
          </g>
          {/* Coordenadas en latón */}
          <g fill="#c8a45c" fontFamily="'JetBrains Mono', monospace" fontSize="8" opacity="0.85">
            <text x="116" y="14" textAnchor="middle">
              N · 0°
            </text>
            <text x="116" y="228" textAnchor="middle">
              S · 180°
            </text>
            <text x="12" y="119" textAnchor="middle">
              W
            </text>
          </g>
          <g fill="#e6b566">
            <circle cx="116" cy="38" r="3.2" />
            <circle cx="194" cy="116" r="2.8" />
            <circle cx="116" cy="194" r="2.8" />
            <circle cx="62" cy="74" r="2.4" />
          </g>
          <circle cx="116" cy="116" r="10" fill="#0d1b2a" stroke="#e6b566" strokeWidth="2.2" />
        </svg>
        {primera?.cover_url && (
          <div className="observatorio-estrella-anillo">
            <img src={getCoverSrc(primera.cover_url)} alt="" width={72} height={72} />
            <small>{primera.title}</small>
            <span>{primera.artist}</span>
          </div>
        )}
      </div>
    </section>
  );
}
