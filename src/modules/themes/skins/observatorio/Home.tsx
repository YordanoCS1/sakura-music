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
        <svg viewBox="0 0 200 200" role="img" aria-label="Astrolabio de latón">
          <g fill="none" stroke="#c8a45c" strokeWidth="1.6">
            <circle cx="100" cy="100" r="76" />
            <circle cx="100" cy="100" r="54" />
            <circle cx="100" cy="100" r="28" />
            <path d="M100 14v172M14 100h172" />
            <path d="M46 46l108 108M154 46L46 154" opacity=".5" />
          </g>
          <g fill="#e6b566">
            <circle cx="100" cy="24" r="3" />
            <circle cx="170" cy="100" r="2.5" />
            <circle cx="100" cy="176" r="2.5" />
            <circle cx="46" cy="62" r="2" />
          </g>
          <circle cx="100" cy="100" r="9" fill="#0d1b2a" stroke="#e6b566" strokeWidth="2" />
        </svg>
        {primera?.cover_url && (
          <div className="observatorio-estrella-anillo">
            <img src={getCoverSrc(primera.cover_url)} alt="" width={72} height={72} />
            <small>{primera.title}</small>
          </div>
        )}
      </div>
    </section>
  );
}
