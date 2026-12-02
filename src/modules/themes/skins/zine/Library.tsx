import { useState } from 'react';
import type { LibrarySkinProps } from '../../contrato';

export default function ZineLibrary({
  vistaTracks,
  total,
  activeTrack,
  navCarpetas,
  selectorCarpetas,
  vacio,
  acciones,
  portadaDe,
  onPlayTrack,
  onPresentTrack,
}: LibrarySkinProps) {
  const [filtro, setFiltro] = useState('todo');
  const filtradas = vistaTracks.filter(
    (t) => filtro === 'todo' || `${t.genre} ${t.album}`.toLowerCase().includes(filtro),
  );
  return (
    <div className="zine-library" data-library="zine" data-vista="collage">
      <header className="zine-lib-cabecera">
        <div>
          <small>Nº 01 · FANZINE SONORO</small>
          <h1>Recortes de música</h1>
        </div>
        {navCarpetas}
        <span className="zine-lib-count">{total} RECORTES · PEGAR Y SONAR</span>
      </header>
      {selectorCarpetas}
      {vistaTracks.length === 0 ? (
        vacio
      ) : (
        <div className="zine-biblioteca">
          <div className="zine-portada-lib">
            <span className="zine-edicion">EDICIÓN 01 · SAKURA MUSIC</span>
            <strong>
              VIÑETAS
              <br />
              SONORAS
            </strong>
            <span className="zine-giro" aria-hidden="true">
              ★★★
            </span>
          </div>
          <div className="zine-indice">
            {['todo', 'pop', 'chill', 'rock'].map((f, i) => (
              <button
                key={f}
                type="button"
                className={filtro === f ? 'is-activo' : ''}
                onClick={() => setFiltro(f)}
              >
                <span>{String(i + 1).padStart(2, '0')}</span>
                {f.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="zine-collage">
            {filtradas.map((track, i) => (
              <article
                key={track.id}
                data-track-id={track.id}
                className={`zine-recorte zine-recorte-${(i % 4) + 1} ${activeTrack?.id === track.id ? 'is-activo' : ''}`}
              >
                <span className="zine-cinta-adhesiva" aria-hidden="true" />
                <span className="zine-pagina" aria-hidden="true">
                  P.{String(i + 1).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => onPlayTrack(track)}
                  onDoubleClick={() => onPresentTrack?.(track)}
                >
                  <span className="zine-portada">{portadaDe(track)}</span>
                  <strong>{track.title}</strong>
                  <small>
                    {track.artist} · {track.duration_str}
                  </small>
                </button>
                <div className="zine-acc">{acciones(track)}</div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
