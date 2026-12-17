import type { LibrarySkinProps } from '../../contrato';

/** Biblioteca de Tanabata: deseos colgantes en una cuerda bajo el cielo estrellado. */
export default function TanabataLibrary({
  vistaTracks,
  total,
  activeTrack,
  getCoverSrc,
  navCarpetas,
  carpetas,
  onAbrirCarpeta,
  vacio,
  acciones,
  portadaDe,
  onPlayTrack,
  onPresentTrack,
}: LibrarySkinProps) {
  return (
    <div className="tanabata-library" data-library="tanabata">
      <header className="tanabata-lib-cabecera">
        <div>
          <p className="tanabata-kicker">願 · DESEOS COLGADOS</p>
          <h1>Mis deseos</h1>
          <p>
            {total} {total === 1 ? 'deseo' : 'deseos'} en la cuerda del festival.
          </p>
        </div>
        {navCarpetas}
      </header>

      {carpetas.length > 0 && (
        <section className="tanabata-nudos" aria-label="Carpetas del festival">
          {carpetas.map((carpeta) => (
            <button
              key={carpeta.relativePath}
              type="button"
              className="tanabata-nudo"
              onClick={() => onAbrirCarpeta(carpeta.name)}
            >
              <span className="tanabata-nudo-hilo" aria-hidden="true" />
              {carpeta.coverUrl ? (
                <img
                  className="tanabata-nudo-cover"
                  src={getCoverSrc(carpeta.coverUrl)}
                  alt=""
                  loading="lazy"
                />
              ) : (
                <span aria-hidden="true">✧</span>
              )}
              <strong>{carpeta.name}</strong>
              <small>
                {carpeta.trackCount} {carpeta.trackCount === 1 ? 'deseo' : 'deseos'}
              </small>
            </button>
          ))}
        </section>
      )}

      {vistaTracks.length === 0 ? (
        vacio
      ) : (
        <ol className="tanabata-cuerda">
          {vistaTracks.map((track, idx) => {
            const sonando = activeTrack?.id === track.id;
            return (
              <li
                key={track.id}
                className={`tanabata-tanzaku ${sonando ? 'is-playing' : ''}`}
                data-track-id={track.id}
              >
                <span className="tanabata-hilo" aria-hidden="true" />
                <span className="tanabata-num">{String(idx + 1).padStart(2, '0')}</span>
                <span className="tanabata-sello" aria-hidden="true">
                  {sonando ? '星' : '願'}
                </span>
                <button
                  type="button"
                  className="tanabata-cover"
                  onClick={() => (onPresentTrack ? onPresentTrack(track) : onPlayTrack(track))}
                  aria-label={`Abrir ${track.title}`}
                >
                  {portadaDe(track)}
                </button>
                <button
                  type="button"
                  className="tanabata-titulo"
                  onClick={() => onPlayTrack(track)}
                >
                  {track.title}
                </button>
                <span className="tanabata-artista">
                  {track.artist} · {track.duration_str}
                </span>
                <div className="tanabata-acciones">{acciones(track)}</div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
