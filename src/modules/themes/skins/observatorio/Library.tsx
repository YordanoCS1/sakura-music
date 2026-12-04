import type { LibrarySkinProps } from '../../contrato';

/** Letras griegas que nombran a cada carta del catálogo. */
const GRIEGOS = ['α', 'β', 'γ', 'δ', 'ε', 'ζ', 'η', 'θ', 'ι', 'κ', 'λ', 'μ', 'ν', 'ξ'];

/**
 * Biblioteca de Observatorio: las portadas son estrellas caídas sobre un viejo
 * mapa celeste. Cada carta flota en un aro de latón, escalonada, con un cintillo
 * de cobre con sus datos; la que suena se enciende.
 */
export default function ObservatorioLibrary({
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
  return (
    <div className="observatorio-library" data-library="observatorio" data-vista="mesa">
      <header className="observatorio-lib-cabecera">
        <div>
          <h1>Carta celeste</h1>
          <p>
            {total} {total === 1 ? 'estrella' : 'estrellas'} caídas sobre el mapa del santuario.
          </p>
        </div>
        {navCarpetas}
      </header>
      {carpetas.length > 0 && (
        <section className="observatorio-indice" aria-label="Catálogo de carpetas">
          <span className="observatorio-indice-titulo">Índice de constelaciones</span>
          <div className="observatorio-indice-fila">
            {carpetas.map((carpeta) => (
              <button
                key={carpeta.relativePath}
                type="button"
                className="observatorio-ficha"
                onClick={() => onAbrirCarpeta(carpeta.name)}
              >
                <span className="observatorio-ficha-lente">
                  {carpeta.coverUrl ? (
                    <img src={getCoverSrc(carpeta.coverUrl)} alt="" loading="lazy" />
                  ) : (
                    <span aria-hidden="true">✦</span>
                  )}
                </span>
                <span className="observatorio-ficha-nombre">{carpeta.name}</span>
                <small>
                  {carpeta.trackCount} {carpeta.trackCount === 1 ? 'astro' : 'astros'}
                </small>
              </button>
            ))}
          </div>
        </section>
      )}
      {vistaTracks.length === 0 ? (
        vacio
      ) : (
        <div className="observatorio-mesa">
          <div className="observatorio-brujula" aria-hidden="true">
            <svg viewBox="0 0 200 200">
              <g fill="none" stroke="#c8a45c" strokeWidth="0.7">
                <circle cx="100" cy="100" r="94" opacity="0.55" />
                <circle cx="100" cy="100" r="70" opacity="0.4" strokeDasharray="2 4" />
                <circle cx="100" cy="100" r="46" opacity="0.5" />
                <path d="M100 6v188M6 100h188" opacity="0.3" />
                <path d="M100 100l46-46M100 100L54 146" opacity="0.35" />
              </g>
              <path d="M100 22l14 64-14 10-14-10Z" fill="#c8a45c" opacity="0.7" />
              <path d="M178 100l-64 14-10-14 10-14Z" fill="#c8a45c" opacity="0.35" />
              <circle cx="100" cy="100" r="4" fill="#e6b566" />
            </svg>
          </div>

          <ol className="observatorio-cartas">
            {vistaTracks.map((track, indice) => {
              const activa = activeTrack?.id === track.id;
              const alto = indice % 2 === 1;
              return (
                <li
                  key={track.id}
                  className={`observatorio-carta${alto ? ' is-alta' : ''}${
                    activa ? ' is-activa' : ''
                  }`}
                  data-track-id={track.id}
                  aria-current={activa ? 'true' : undefined}
                >
                  <span className="observatorio-cuerda" aria-hidden="true">
                    {GRIEGOS[indice % GRIEGOS.length]}
                  </span>
                  <button
                    type="button"
                    className="observatorio-aro"
                    onClick={() => onPlayTrack(track)}
                    onDoubleClick={() => onPresentTrack?.(track)}
                    aria-label={`Reproducir ${track.title}`}
                  >
                    <span className="observatorio-carta-letra" aria-hidden="true">
                      {GRIEGOS[indice % GRIEGOS.length]}
                    </span>
                    {track.cover_url ? (
                      <img
                        src={getCoverSrc(track.cover_url)}
                        alt=""
                        width={256}
                        height={256}
                        loading="lazy"
                      />
                    ) : (
                      <svg viewBox="0 0 64 64" role="img" aria-label="Estrella sin portada">
                        <circle cx="32" cy="32" r="22" fill="#c8a45c" opacity="0.22" />
                        <circle
                          cx="32"
                          cy="32"
                          r="22"
                          fill="none"
                          stroke="#c8a45c"
                          strokeWidth="1.6"
                        />
                        <circle cx="32" cy="32" r="3" fill="#e6b566" />
                      </svg>
                    )}
                  </button>
                  <div className="observatorio-cintillo">
                    <h3>{track.title}</h3>
                    <p>
                      {track.artist} · {track.album}
                    </p>
                    <footer>{acciones(track)}</footer>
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
