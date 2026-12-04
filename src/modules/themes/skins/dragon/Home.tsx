import type { HomeSkinProps } from '../../contrato';

/** Home de Dragón chino: un pergamino, una perla y un dragón de tinta. */
export default function DragonHome({ trackCount, tracks, getCoverSrc, onNavigate }: HomeSkinProps) {
  const primera = tracks[0];

  return (
    <section className="dragon-home" aria-labelledby="dragon-titulo">
      <div className="dragon-pergamino" aria-hidden="true">
        <span>卷之一</span>
        <span>卷之二</span>
        <span>卷之三</span>
      </div>

      <div className="dragon-copia">
        <span className="dragon-sello" aria-hidden="true">
          龍
        </span>
        <h1 id="dragon-titulo">
          La música se eleva como el <em>dragón</em>.
        </h1>
        <p className="dragon-intro">
          Un santuario de música: cada disco es una perla que el dragón guarda en su pergamino.
          Desenrúllalo para localizar la que suena.
        </p>
        <div className="dragon-acciones">
          <button type="button" onClick={() => onNavigate('library')}>
            Abrir el pergamino
          </button>
          <button type="button" onClick={() => onNavigate('search')}>
            Buscar una perla
          </button>
        </div>
        <dl className="dragon-datos">
          <div>
            <dt>Perlas</dt>
            <dd>{trackCount}</dd>
          </div>
          <div>
            <dt>Última perla</dt>
            <dd>{primera?.title ?? 'Sin registrar'}</dd>
          </div>
        </dl>
      </div>

      <div className="dragon-arte">
        {primera?.cover_url && (
          <div className="dragon-muestra">
            <span className="dragon-perla">
              <img src={getCoverSrc(primera.cover_url)} alt="" />
            </span>
            <small>{primera.title}</small>
          </div>
        )}
        <svg viewBox="0 0 220 220" role="img" aria-label="Dragón chino de trazo de tinta">
          <g fill="none" stroke="#c9a227" strokeWidth="2.4" strokeLinecap="round">
            <path d="M30 186c50 12 96-14 98-58 2-38-28-59-52-45-19 11-11 40 14 36 20-3 21-28 7-40" />
            <path d="M92 90c-6-22 14-42 40-34 22 7 22 34 3 44-16 8-30-4-27-18 2-10 12-13 19-8" />
            <path d="M140 80c20-8 36-2 46 12m-46-12c6-14 22-22 36-18" />
          </g>
          <g fill="#c1272d" stroke="#c9a227" strokeWidth="1.6">
            <circle cx="156" cy="72" r="5" />
            <path d="M150 60l-14-10 18 4 4-16 5 17 17-6-13 12 12 9-18-2Z" />
          </g>
          <g fill="#2f6b5d" stroke="#c9a227" strokeWidth="1.4">
            <path d="M60 150c-18-4-28-18-24-32 16 4 27 16 24 32Z" />
            <path d="M104 176c-14 10-32 8-41-3 13-9 30-10 41 3Z" />
          </g>
          <g fill="none" stroke="#f2ead8" strokeWidth="1" opacity=".5">
            <path d="M22 40c18-10 32-6 40 4m-30 8c20-8 34-2 42 10" />
            <path d="M172 156c18-8 32-4 40 6m-30 8c18-6 30 0 36 10" />
          </g>
        </svg>
        <p className="dragon-pie">Perla I · guardada en este equipo</p>
      </div>
    </section>
  );
}
