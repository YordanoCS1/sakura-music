import { useState } from 'react';
import type { LibrarySkinProps } from '../../contrato';

export default function ArcadeLibrary({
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
  const [filtro, setFiltro] = useState('todas');
  const filtradas = vistaTracks.filter(
    (t) => filtro === 'todas' || ` ${t.genre} ${t.album} `.toLowerCase().includes(filtro),
  );
  const enPantalla = activeTrack ?? filtradas[0];
  return (
    <div className="arcade-library" data-library="arcade" data-vista="consola">
      <header className="arcade-lib-cabecera">
        <div>
          <small>★ INSERT COIN · BIBLIOTECA ARCADE</small>
          <h1>Cartuchos de Sakura</h1>
        </div>
        {navCarpetas}
        <span className="arcade-lib-count">1UP · {total} CARTUCHOS</span>
      </header>
      {selectorCarpetas}
      {vistaTracks.length === 0 ? (
        vacio
      ) : (
        <div className="arcade-biblioteca">
          <div className="arcade-consola">
            <div className="arcade-crt">
              <span className="arcade-crt-label">PANTALLA 01 · JUEGO EN CURSO</span>
              <div className="arcade-crt-pantalla">
                <span className="arcade-crt-marca" aria-hidden="true">
                  ★
                </span>
                <strong>{enPantalla?.title ?? 'INSERT COIN'}</strong>
                <small>{enPantalla ? enPantalla.artist : 'ELIGE UN CARTUCHO'}</small>
              </div>
              <div className="arcade-score">
                <span>1UP · {String(total).padStart(6, '0')}</span>
                <span>HI · 999999</span>
              </div>
            </div>
            <div className="arcade-mando" aria-hidden="true">
              <div className="arcade-joystick">
                <i />
              </div>
              <div className="arcade-botones-mando">
                <i />
                <i />
                <i />
              </div>
              <span>PLAYER 1</span>
            </div>
          </div>
          <div className="arcade-ranura">
            <div className="arcade-filtros">
              <span>SELECT ·</span>
              {['todas', 'pop', 'chill', 'rock'].map((f) => (
                <button
                  key={f}
                  type="button"
                  className={filtro === f ? 'is-activo' : ''}
                  onClick={() => setFiltro(f)}
                >
                  {f.toUpperCase()}
                </button>
              ))}
            </div>
            <div className="arcade-cartuchos">
              {filtradas.map((track, i) => (
                <article
                  key={track.id}
                  data-track-id={track.id}
                  className={`arcade-cartucho ${activeTrack?.id === track.id ? 'is-activo' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => onPlayTrack(track)}
                    onDoubleClick={() => onPresentTrack?.(track)}
                  >
                    <span className="arcade-cartucho-tapa">
                      <span className="arcade-portada">{portadaDe(track)}</span>
                      <span className="arcade-cartucho-marca">SAKURA</span>
                    </span>
                    <strong>{track.title}</strong>
                    <small>
                      {track.artist} · {track.album}
                    </small>
                    <span className="arcade-num">NIVEL {String(i + 1).padStart(2, '0')}</span>
                  </button>
                  <div className="arcade-acc">{acciones(track)}</div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
