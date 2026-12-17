import type { CSSProperties } from 'react';
import type { LibrarySkinProps } from '../../contrato';
import dragonPergamino from './dragon-pergamino.jpg';

/** Numerales chinos para los sellos de cada funda. */
const NUMERALES = ['壹', '貳', '參', '肆', '伍', '陸', '柒', '捌', '玖', '拾'];

/**
 * Biblioteca del Santuario del Dragón: estantería de fundas de LP, con el
 * cristal y el marco de dragón propios del tema. Referencia de disposición:
 * Kissaten, con identidad de tinta, cinabrio y oro.
 */
export default function DragonLibrary({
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
  const fondo = { '--dragon-cinta': `url(${dragonPergamino})` } as CSSProperties;

  return (
    <div className="dragon-biblioteca" data-library="dragon" style={fondo}>
      <header className="dragon-scroll-cabecera">
        <div className="dragon-scroll-titulo">
          <span className="dragon-scroll-sello" aria-hidden="true">
            龍
          </span>
          <div>
            <p className="dragon-scroll-kicker">卷 · PERGAMINO DE LAS PERLAS</p>
            <h1>Cámara de las Perlas</h1>
            <p>
              {total} {total === 1 ? 'disco custodiado' : 'discos custodiados'} en la estantería del
              santuario.
            </p>
          </div>
        </div>
        {navCarpetas}
      </header>

      {carpetas.length > 0 && (
        <div className="dragon-capitulos" role="group" aria-label="Capítulos del pergamino">
          <span className="dragon-capitulos-etiqueta" aria-hidden="true">
            卷
          </span>
          {carpetas.map((carpeta) => (
            <button
              key={carpeta.relativePath}
              type="button"
              className="dragon-capitulo"
              onClick={() => onAbrirCarpeta(carpeta.name)}
            >
              <span className="dragon-capitulo-perla">
                {carpeta.coverUrl ? (
                  <img src={getCoverSrc(carpeta.coverUrl)} alt="" loading="lazy" />
                ) : (
                  <span aria-hidden="true">珠</span>
                )}
              </span>
              {carpeta.name}
              <small>{carpeta.trackCount} 卷</small>
            </button>
          ))}
        </div>
      )}

      {vistaTracks.length === 0 ? (
        vacio
      ) : (
        <div className="dragon-estanteria">
          {vistaTracks.map((track, indice) => {
            const sonando = activeTrack?.id === track.id;
            return (
              <article
                key={track.id}
                className="dragon-funda-marco"
                data-track-id={track.id}
                aria-current={sonando ? 'true' : undefined}
              >
                <div className="dragon-funda">
                  <span className="dragon-funda-vinilo" aria-hidden="true" />
                  <button
                    type="button"
                    className="dragon-funda-cover"
                    onClick={() => (onPresentTrack ? onPresentTrack(track) : onPlayTrack(track))}
                    aria-label={`Abrir ${track.title}`}
                  >
                    {portadaDe(track)}
                  </button>
                  <div className="dragon-funda-etiqueta">
                    <span className="dragon-sello-num" aria-hidden="true">
                      {NUMERALES[indice] ?? String(indice + 1).padStart(2, '0')}
                    </span>
                    <button type="button" onClick={() => onPlayTrack(track)}>
                      {track.title}
                    </button>
                    <small>
                      {track.artist} · {track.format || 'FLAC'}
                    </small>
                    {sonando && (
                      <span className="dragon-funda-sello" aria-hidden="true">
                        奏
                      </span>
                    )}
                  </div>
                  <div className="dragon-funda-acciones">{acciones(track)}</div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
