import type { LibrarySkinProps } from '../../contrato';

/** Biblioteca de Walkman 90s: cada pista es un casete físico con etiqueta y carretes. */
export default function WalkmanLibrary({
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
    <div className="walkman-library" data-library="walkman">
      <header className="walkman-lib-cabecera">
        <div className="walkman-lib-titulo">
          <span className="walkman-lib-kicker">CASETE RACK · TYPE II CrO₂</span>
          <h1>Estuche de casetes</h1>
          <p>
            {total} {total === 1 ? 'cinta grabada' : 'cintas grabadas'} en tu colección portátil.
          </p>
        </div>
        {navCarpetas}
      </header>

      {carpetas.length > 0 && (
        <section className="walkman-mixtapes" aria-label="Mixtapes por carpeta">
          <span className="walkman-mixtapes-etiqueta">MIXTAPES EN ESTUCHE</span>
          <div className="walkman-mixtapes-fila">
            {carpetas.map((carpeta, idx) => (
              <button
                key={carpeta.relativePath}
                type="button"
                className="walkman-mixtape"
                onClick={() => onAbrirCarpeta(carpeta.name)}
              >
                <span className="walkman-mixtape-indice" aria-hidden="true">
                  M{String(idx + 1).padStart(2, '0')}
                </span>
                <span className="walkman-mixtape-cover">
                  {carpeta.coverUrl ? (
                    <img src={getCoverSrc(carpeta.coverUrl)} alt="" loading="lazy" />
                  ) : (
                    <span aria-hidden="true">◉</span>
                  )}
                </span>
                <span className="walkman-mixtape-meta">
                  <strong>{carpeta.name}</strong>
                  <small>
                    {carpeta.trackCount} {carpeta.trackCount === 1 ? 'corte' : 'cortes'}
                  </small>
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {vistaTracks.length === 0 ? (
        vacio
      ) : (
        <ol className="walkman-rejilla">
          {vistaTracks.map((track, idx) => {
            const sonando = activeTrack?.id === track.id;
            return (
              <li key={track.id} className={`walkman-casete-card ${sonando ? 'is-playing' : ''}`}>
                <div className="walkman-casete-carcasa">
                  <div className="walkman-casete-etiqueta-lib">
                    <button
                      type="button"
                      className="walkman-casete-portada-btn"
                      onClick={() => (onPresentTrack ? onPresentTrack(track) : onPlayTrack(track))}
                      aria-label={`Abrir ${track.title}`}
                    >
                      {portadaDe(track)}
                    </button>
                    <div className="walkman-casete-datos">
                      <div className="walkman-casete-fila-top">
                        <span>
                          A{String(idx + 1).padStart(2, '0')} · {track.format || 'TAPE'}
                        </span>
                        <span>{track.duration_str}</span>
                      </div>
                      <button
                        type="button"
                        className="walkman-tarjeta-titulo"
                        onClick={() => onPlayTrack(track)}
                      >
                        {track.title}
                      </button>
                      <span className="walkman-tarjeta-artista">{track.artist}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="walkman-cinta-visor"
                    onClick={() => onPlayTrack(track)}
                    aria-label={`Reproducir ${track.title}`}
                  >
                    <span className="walkman-mini-carrete" aria-hidden="true" />
                    <span className="walkman-cinta-banda" aria-hidden="true">
                      {sonando ? '▶ PLAYING' : 'SIDE A'}
                    </span>
                    <span className="walkman-mini-carrete" aria-hidden="true" />
                  </button>

                  <div className="walkman-casete-pie">
                    <span className="walkman-guia-huecos" aria-hidden="true">
                      <i />
                      <i />
                    </span>
                    <div className="walkman-tarjeta-acciones">{acciones(track)}</div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
