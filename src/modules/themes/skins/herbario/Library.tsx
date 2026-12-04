import { useMemo } from 'react';
import type { ScannedTrack } from '../../../../types';
import type { LibrarySkinProps } from '../../contrato';

/** Biblioteca de Herbario: un índice alfabético de pliegos dentro de cajones. */
export default function HerbarioLibrary({
  vistaTracks,
  total,
  activeTrack,
  getCoverSrc,
  navCarpetas,
  carpetas,
  onAbrirCarpeta,
  vacio,
  acciones,
  onPlayTrack,
  onPresentTrack,
}: LibrarySkinProps) {
  const cajones = useMemo(() => {
    const agrupados = new Map<string, ScannedTrack[]>();
    for (const track of vistaTracks) {
      const letra = (track.title.trim()[0] ?? '#').toLocaleUpperCase('es');
      const grupo = agrupados.get(letra);
      if (grupo) grupo.push(track);
      else agrupados.set(letra, [track]);
    }
    return [...agrupados.entries()].sort(([a], [b]) => a.localeCompare(b, 'es'));
  }, [vistaTracks]);

  return (
    <div className="herbario-library" data-library="herbario" data-vista="pliegos">
      <header className="herbario-lib-cabecera">
        <div>
          <h1>Índice de la colección</h1>
          <p>Los pliegos se ordenan por la primera letra de su título.</p>
        </div>
        {navCarpetas}
        <span className="herbario-lib-resumen">
          {total} {total === 1 ? 'ejemplar' : 'ejemplares'} en {cajones.length}{' '}
          {cajones.length === 1 ? 'letra' : 'letras'}
        </span>
      </header>
      {carpetas.length > 0 && (
        <section className="herbario-legajos" aria-label="Legajos de la colección">
          <span className="herbario-legajos-titulo">Legajos · {carpetas.length}</span>
          <div className="herbario-legajos-fila">
            {carpetas.map((carpeta) => (
              <button
                key={carpeta.relativePath}
                type="button"
                className="herbario-legajo"
                onClick={() => onAbrirCarpeta(carpeta.name)}
              >
                <span className="herbario-legajo-funda">
                  {carpeta.coverUrl ? (
                    <img src={getCoverSrc(carpeta.coverUrl)} alt="" loading="lazy" />
                  ) : (
                    <span aria-hidden="true">❧</span>
                  )}
                </span>
                <span className="herbario-legajo-nombre">{carpeta.name}</span>
                <small>
                  {carpeta.trackCount} {carpeta.trackCount === 1 ? 'pliego' : 'pliegos'}
                </small>
              </button>
            ))}
          </div>
        </section>
      )}
      {vistaTracks.length === 0 ? (
        vacio
      ) : (
        <div className="herbario-cajonera">
          {cajones.map(([letra, tracks]) => (
            <section
              className="herbario-cajon"
              key={letra}
              aria-labelledby={`herbario-letra-${letra}`}
            >
              <div className="herbario-solapa">
                <h2 id={`herbario-letra-${letra}`}>{letra}</h2>
                <span>
                  {tracks.length} {tracks.length === 1 ? 'pliego' : 'pliegos'}
                </span>
              </div>
              <div className="herbario-pliegos">
                {tracks.map((track, indice) => {
                  const enEstudio = activeTrack?.id === track.id;
                  return (
                    <article
                      className={`herbario-pliego${enEstudio ? ' is-activo' : ''}`}
                      key={track.id}
                      data-track-id={track.id}
                      aria-current={enEstudio ? 'true' : undefined}
                    >
                      {track.cover_url ? (
                        <img
                          className="herbario-cubierta"
                          src={getCoverSrc(track.cover_url)}
                          alt=""
                          width={160}
                          height={120}
                          loading="lazy"
                        />
                      ) : (
                        <svg
                          className="herbario-cubierta"
                          viewBox="0 0 160 120"
                          role="img"
                          aria-label="Pliego sin portada"
                        >
                          <path
                            d="M80 104V26M80 74c-18-8-24-22-20-34 14 3 24 16 20 34Zm0-16c16-11 23-24 19-36-15 4-23 18-19 36Z"
                            fill="#94ab8b"
                            stroke="#16342c"
                            strokeWidth="2"
                          />
                        </svg>
                      )}
                      <div className="herbario-etiqueta">
                        <span className="herbario-codigo">
                          H-{String(indice + 1).padStart(3, '0')}
                        </span>
                        <h3>
                          <button
                            type="button"
                            className="herbario-abrir"
                            onClick={() => onPlayTrack(track)}
                            onDoubleClick={() => onPresentTrack?.(track)}
                          >
                            {track.title}
                          </button>
                        </h3>
                        <p>
                          {track.artist}, {track.album}, {track.duration_str}
                        </p>
                      </div>
                      <footer>{acciones(track)}</footer>
                      {enEstudio && (
                        <span className="herbario-sello-activo" aria-hidden="true">
                          En estudio
                        </span>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
