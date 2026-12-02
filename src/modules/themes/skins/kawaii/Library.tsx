import { useState } from 'react';
import type { ScannedTrack } from '../../../../types';
import type { LibrarySkinProps } from '../../contrato';

export default function KawaiiLibrary({
  vistaTracks,
  total,
  activeTrack,
  navCarpetas,
  selectorCarpetas,
  vacio,
  acciones,
  onPlayTrack,
  onPresentTrack,
}: LibrarySkinProps) {
  const [seleccionada, setSeleccionada] = useState<ScannedTrack | null>(null);
  const enPantalla = seleccionada ?? vistaTracks[0];
  return (
    <div className={'tama-library tama-biblioteca'} data-library="kawaii" data-vista="criaturas">
      <header className="sakura-lib-cabecera">
        <div>
          <small>◕ · BIBLIOTECA VIVA</small>
          <h1>Tus criaturas musicales</h1>
        </div>
        {navCarpetas}
        <span className="sakura-lib-count">{total} criaturas</span>
      </header>
      {selectorCarpetas}
      {vistaTracks.length === 0 ? (
        vacio
      ) : (
        <div className="tama-biblioteca">
          <aside className="tama-pantalla">
            <span className="tama-pantalla-label">PANTALLA PRINCIPAL</span>
            <div className="tama-lcd">
              <span className="tama-cara">{activeTrack ? '(◕‿◕)' : '(‑‿‑ )'}</span>
              <small>{enPantalla ? `SONANDO · ${enPantalla.title}` : 'ESPERANDO CRIATURA'}</small>
            </div>
            <div className="tama-pantalla-acciones">{acciones(enPantalla)}</div>
          </aside>
          <ol className="tama-lista">
            {vistaTracks.map((track, i) => (
              <li
                key={track.id}
                data-track-id={track.id}
                className={`tama-fila ${seleccionada?.id === track.id ? 'is-activa' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setSeleccionada(track);
                    onPlayTrack(track);
                  }}
                  onDoubleClick={() => onPresentTrack?.(track)}
                >
                  <span className="tama-avatar" aria-hidden="true">
                    {['♪', '✿', '☁', '✦', '★', '♡'][i % 6]}
                  </span>
                  <span className="tama-datos">
                    <strong>{track.title}</strong>
                    <small>
                      {track.artist} · {track.album}
                    </small>
                  </span>
                  <span className="tama-dur">{track.duration_str}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
