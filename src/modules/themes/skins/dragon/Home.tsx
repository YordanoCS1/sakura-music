import type { HomeSkinProps } from '../../contrato';
import dragonPergamino from './dragon-pergamino.jpg';

/** Home de Santuario del Dragón: un pergamino, una perla y un dragón de tinta. */
export default function DragonHome({ trackCount, tracks, getCoverSrc, onNavigate }: HomeSkinProps) {
  const primera = tracks[0];

  return (
    <section className="dragon-home" aria-labelledby="dragon-titulo">
      <img
        src={dragonPergamino}
        alt="Nueve dragones, tinta sobre papel de Chen Rong (1244)"
        className="dragon-chen-scroll"
      />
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
        <p className="dragon-pie">Perla I · guardada en este equipo</p>
      </div>
    </section>
  );
}
