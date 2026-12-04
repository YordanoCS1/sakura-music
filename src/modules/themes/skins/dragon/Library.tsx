import type { LibrarySkinProps } from '../../contrato';

/** Numerales chinos tradicionales para el sello cinabrio de cada rollo. */
const NUMERALES = ['壹', '貳', '參', '肆', '伍', '陸', '柒', '捌', '玖', '拾'];

/**
 * Biblioteca de Dragón chino: cada pista es un rollo de papel colgado de una
 * cuerda por su cordón de cinabrio, con su sello y la perla de su portada.
 */
export default function DragonLibrary({
  vistaTracks,
  total,
  activeTrack,
  getCoverSrc,
  navCarpetas,
  vacio,
  acciones,
  onPlayTrack,
  onPresentTrack,
  carpetas,
  onAbrirCarpeta,
}: LibrarySkinProps) {
  return (
    <div className="dragon-library" data-library="dragon" data-vista="rollos">
      <header className="dragon-lib-cabecera">
        <div className="dragon-lib-titulos">
          <h1>Perlas del santuario</h1>
          <p>
            {total} {total === 1 ? 'rollo' : 'rollos'} que el dragón cuelga en el muro del
            santuario.
          </p>
        </div>
        {navCarpetas}
      </header>
      {carpetas.length > 0 && (
        <div className="dragon-carpetas" role="group" aria-label="Rollos por carpeta">
          <span className="dragon-carpetas-etiqueta" aria-hidden="true">
            卷
          </span>
          <div className="dragon-carpetas-fila">
            {carpetas.map((carpeta) => (
              <button
                key={carpeta.relativePath}
                type="button"
                className="dragon-carpeta"
                onClick={() => onAbrirCarpeta(carpeta.name)}
              >
                <span className="dragon-carpeta-perla">
                  {carpeta.coverUrl ? (
                    <img src={getCoverSrc(carpeta.coverUrl)} alt="" loading="lazy" />
                  ) : (
                    <span aria-hidden="true">珠</span>
                  )}
                </span>
                <span className="dragon-carpeta-nombre">{carpeta.name}</span>
                <small>{carpeta.trackCount} 卷</small>
              </button>
            ))}
          </div>
        </div>
      )}
      {vistaTracks.length === 0 ? (
        vacio
      ) : (
        <div className="dragon-muro">
          <div className="dragon-cuerda" aria-hidden="true" />
          <ol className="dragon-rollos">
            {vistaTracks.map((track, indice) => {
              const encendida = activeTrack?.id === track.id;
              return (
                <li
                  key={track.id}
                  className={`dragon-rollo${encendida ? ' is-activa' : ''}`}
                  data-track-id={track.id}
                  aria-current={encendida ? 'true' : undefined}
                >
                  <span className="dragon-clavo" aria-hidden="true" />
                  <span className="dragon-cordon" aria-hidden="true" />
                  <div className="dragon-tablilla">
                    <div className="dragon-fila">
                      <span className="dragon-sello-num" aria-hidden="true">
                        {NUMERALES[indice] ?? String(indice + 1).padStart(2, '0')}
                      </span>
                      <span className="dragon-perla-mini">
                        {track.cover_url ? (
                          <img
                            src={getCoverSrc(track.cover_url)}
                            alt=""
                            width={44}
                            height={44}
                            loading="lazy"
                          />
                        ) : (
                          <svg viewBox="0 0 44 44" role="img" aria-label="Perla sin portada">
                            <circle cx="22" cy="22" r="16" fill="#c9a227" opacity="0.3" />
                            <circle
                              cx="22"
                              cy="22"
                              r="16"
                              fill="none"
                              stroke="#c9a227"
                              strokeWidth="1.6"
                            />
                          </svg>
                        )}
                      </span>
                      <div className="dragon-info">
                        <h3>
                          <button
                            type="button"
                            className="dragon-abrir"
                            onClick={() => onPlayTrack(track)}
                            onDoubleClick={() => onPresentTrack?.(track)}
                          >
                            {track.title}
                          </button>
                        </h3>
                        <p>
                          {track.artist} · {track.album}
                        </p>
                        <div className="dragon-pie-fila">
                          <span className="dragon-duracion">{track.duration_str}</span>
                          {acciones(track)}
                        </div>
                      </div>
                    </div>
                    {encendida && (
                      <span className="dragon-sello-play" aria-hidden="true">
                        正在播
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </div>
  );
}
