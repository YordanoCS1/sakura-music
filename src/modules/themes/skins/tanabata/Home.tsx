import { ArrowRight, Search } from 'lucide-react';
import type { HomeSkinProps } from '../../contrato';

/** Home de Tanabata: deseos escritos en tiras de papel colgadas de hilos bajo las estrellas. */
export default function TanabataHome({
  trackCount,
  tracks,
  getCoverSrc,
  onNavigate,
}: HomeSkinProps) {
  const deseos = tracks.slice(0, 4);
  const destacado = tracks[0];

  return (
    <section className="tanabata-home" aria-labelledby="tanabata-titulo">
      <div className="tanabata-cielo" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="tanabata-hilos" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="tanabata-copia">
        <p className="tanabata-kicker">星 · FESTIVAL DE TANABATA · {trackCount} DESEOS</p>
        <h1 id="tanabata-titulo">
          Pide un deseo a las <em>estrellas</em>.
        </h1>
        <p className="tanabata-intro">
          Cada canción es una tira de papel suspendida de un hilo. Elige una, lee su deseo y deja
          que la música suba al cielo de la noche.
        </p>
        <div className="tanabata-acciones">
          <button type="button" onClick={() => onNavigate('library')}>
            Ver mis deseos <ArrowRight className="w-4 h-4" />
          </button>
          <button type="button" onClick={() => onNavigate('search')}>
            <Search className="w-4 h-4" /> Buscar una canción
          </button>
        </div>
      </div>

      <div className="tanabata-escena">
        <div className="tanabata-papeles">
          {deseos.map((track, idx) => (
            <button
              key={track.id}
              type="button"
              className={`tanabata-tanzaku tanabata-tanzaku-${idx % 3}`}
              onClick={() => onNavigate('library')}
            >
              <span className="tanabata-hilo" aria-hidden="true" />
              <span className="tanabata-sello" aria-hidden="true">
                願
              </span>
              <span className="tanabata-papel-cover">
                {track.cover_url ? (
                  <img src={getCoverSrc(track.cover_url)} alt="" />
                ) : (
                  <span aria-hidden="true">☆</span>
                )}
              </span>
              <strong>{track.title}</strong>
              <small>{track.artist}</small>
            </button>
          ))}
          {deseos.length === 0 && <p className="tanabata-vacio">Aún no hay deseos colgados.</p>}
        </div>

        <aside className="tanabata-destacado">
          <small>DESEO DEL DÍA</small>
          <div className="tanabata-disco">
            {destacado?.cover_url ? (
              <img src={getCoverSrc(destacado.cover_url)} alt="" />
            ) : (
              <span aria-hidden="true">星</span>
            )}
          </div>
          <strong>{destacado?.title ?? 'Sin canciones'}</strong>
          <span>{destacado?.artist ?? 'Añade música para empezar'}</span>
        </aside>
      </div>
    </section>
  );
}
