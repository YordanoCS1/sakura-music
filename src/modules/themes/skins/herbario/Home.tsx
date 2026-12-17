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
          {/* Cuadrícula sutil de herbario y marcas de regla */}
          <g stroke="#a9b9a2" strokeWidth="0.8" opacity="0.45">
            <path d="M24 38 h372 M24 382 h372" />
            <path d="M40 32 v12 M80 32 v8 M120 32 v12 M160 32 v8 M200 32 v12 M240 32 v8 M280 32 v12" />
          </g>
          <text
            x="28"
            y="26"
            fill="#3f5446"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="10"
            letterSpacing="1.5"
          >
            SPECIMEN Nº {String(Math.max(1, trackCount)).padStart(3, '0')}
          </text>
          <ellipse cx="210" cy="214" rx="148" ry="158" fill="#cddcc5" opacity="0.4" />
          <g fill="#94ab8b" stroke="#16342c" strokeWidth="2">
            <path d="M148 214c-30-14-40-40-32-62 27 3 46 27 32 62Z" />
            <path d="M266 176c28-18 36-44 26-65-26 6-42 32-26 65Z" />
            <path d="M156 286c-30-6-46-28-44-51 28 1 50 21 44 51Z" />
            <path d="M254 260c30-8 48-29 47-52-28 2-51 22-47 52Z" />
            <path d="M196 132c-18-22-16-46-3-62 20 11 27 36 3 62Z" />
          </g>
          {/* Nervaduras finas de las hojas */}
          <g fill="none" stroke="#16342c" strokeWidth="1" opacity="0.55">
            <path d="M146 210c-12-16-19-31-24-48" />
            <path d="M267 173c11-17 18-33 20-50" />
            <path d="M154 282c-14-12-24-24-34-40" />
            <path d="M256 256c14-12 25-24 36-39" />
            <path d="M196 128c-5-17-6-32-3-48" />
          </g>
          <g fill="none" stroke="#16342c" strokeWidth="2.4" strokeLinecap="round">
            <path d="M212 374c-10-78 4-158-12-248" />
            <path d="M203 318c-26-18-39-38-47-64" />
            <path d="M207 274c28-19 42-39 47-66" />
            <path d="M198 230c-26-14-36-32-42-54" />
            <path d="M201 188c24-16 35-35 39-56" />
            <path d="M199 146c-14-15-18-31-17-49" />
          </g>
          {/* Flor prensada y bayas */}
          <g fill="#f2d4d7" stroke="#8b2e2c" strokeWidth="1.2">
            <circle cx="152" cy="144" r="9" />
            <circle cx="164" cy="136" r="8" />
            <circle cx="163" cy="151" r="8" />
            <circle cx="146" cy="155" r="7" />
          </g>
          <circle cx="156" cy="146" r="4" fill="#8b2e2c" />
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
            <small className="herbario-ficha">
              {primera.title} · {primera.artist}
            </small>
          </div>
        )}
        <p className="herbario-pie">Pliego I · guardado en este equipo</p>
      </div>
    </section>
  );
}
