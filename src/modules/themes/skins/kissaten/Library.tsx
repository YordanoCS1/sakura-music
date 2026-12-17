import type { LibrarySkinProps } from '../../contrato';

/** Biblioteca de Kissaten Vinilo: fundas de LP ordenadas en el estante de nogal. */
export default function KissatenLibrary({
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
    <div className="kissaten-library" data-library="kissaten">
      <header className="kissaten-lib-cabecera">
        <div>
          <h1>Estante de vinilos</h1>
          <p>
            {total} {total === 1 ? 'disco' : 'discos'} en la colección del kissaten.
          </p>
        </div>
        {navCarpetas}
      </header>

      {carpetas.length > 0 && (
        <section className="kissaten-cajones" aria-label="Cajones de discos">
          {carpetas.map((carpeta) => (
            <button
              key={carpeta.relativePath}
              type="button"
              className="kissaten-cajon"
              onClick={() => onAbrirCarpeta(carpeta.name)}
            >
              <span className="kissaten-cajon-cover">
                {carpeta.coverUrl ? (
                  <img src={getCoverSrc(carpeta.coverUrl)} alt="" loading="lazy" />
                ) : (
                  <span aria-hidden="true">◎</span>
                )}
              </span>
              <span className="kissaten-cajon-info">
                <strong>{carpeta.name}</strong>
                <small>
                  {carpeta.trackCount} {carpeta.trackCount === 1 ? 'LP' : 'LPs'}
                </small>
              </span>
            </button>
          ))}
        </section>
      )}

      {vistaTracks.length === 0 ? (
        vacio
      ) : (
        <ol className="kissaten-estante">
          {vistaTracks.map((track, idx) => {
            const sonando = activeTrack?.id === track.id;
            return (
              <li key={track.id} className={`kissaten-funda ${sonando ? 'is-playing' : ''}`}>
                <div className="kissaten-funda-arte">
                  <span className="kissaten-disco-asomado" aria-hidden="true" />
                  <button
                    type="button"
                    className="kissaten-funda-cover"
                    onClick={() => (onPresentTrack ? onPresentTrack(track) : onPlayTrack(track))}
                    aria-label={`Abrir ${track.title}`}
                  >
                    {portadaDe(track)}
                  </button>
                </div>
                <div className="kissaten-funda-meta">
                  <span className="kissaten-num">LP {String(idx + 1).padStart(2, '0')}</span>
                  <button
                    type="button"
                    className="kissaten-titulo"
                    onClick={() => onPlayTrack(track)}
                  >
                    {track.title}
                  </button>
                  <span className="kissaten-artista">
                    {track.artist} · {track.duration_str}
                  </span>
                </div>
                <div className="kissaten-funda-acciones">{acciones(track)}</div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
