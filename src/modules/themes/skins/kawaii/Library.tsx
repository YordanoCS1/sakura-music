import { useState } from 'react';
import type { ScannedTrack } from '../../../../types';
import type { LibrarySkinProps } from '../../contrato';

const CARAS = ['(◕‿◕)', '(◕‿◕)', '(≧▽≦)', '(‑‿‑ )', '(◕‿◕)', '(♥‿♥)'];
const ANIMOS = {
  idle: { cara: '(◕‿◕)', texto: 'ESPERANDO · ELIGE UNA CRIATURA' },
  happy: { cara: '(≧▽≦)', texto: 'FELIZ · JUGANDO' },
  sleep: { cara: '(‑‿‑ )', texto: 'SUEÑO · PAUSA' },
  love: { cara: '(♥‿♥)', texto: 'ENAMORADO · FAVORITO' },
};
type Animo = keyof typeof ANIMOS;

/** Vivero de criaturas: cada pista es una cápsula con su propia cara LCD. */
export default function KawaiiLibrary({
  vistaTracks,
  total,
  activeTrack,
  carpetas,
  getCoverSrc,
  navCarpetas,
  onAbrirCarpeta,
  vacio,
  acciones,
  onPlayTrack,
  onPresentTrack,
}: LibrarySkinProps) {
  const [seleccionada, setSeleccionada] = useState<ScannedTrack | null>(null);
  const [animo, setAnimo] = useState<Animo>('idle');
  const enPantalla = seleccionada ?? activeTrack ?? vistaTracks[0];

  const reproducir = (track: ScannedTrack) => {
    setSeleccionada(track);
    setAnimo('happy');
    onPlayTrack(track);
  };

  return (
    <div className="tama-library" data-library="kawaii" data-vista="vivero">
      <header className="tama-lib-cabecera">
        <div>
          <small>◕ · VIVERO SONORO</small>
          <h1>Tus criaturas musicales</h1>
        </div>
        {navCarpetas}
        <span className="tama-lib-count">{total} criaturas</span>
      </header>
      {carpetas.length > 0 && (
        <section className="tama-nidos" aria-label="Carpetas del vivero">
          <span className="tama-nidos-titulo">NIDOS · {carpetas.length}</span>
          <div className="tama-nidos-lista">
            {carpetas.map((carpeta, i) => (
              <button
                key={carpeta.relativePath}
                type="button"
                className="tama-nido"
                onClick={() => onAbrirCarpeta(carpeta.name)}
              >
                <span className="tama-nido-aro">
                  {carpeta.coverUrl ? (
                    <img src={getCoverSrc(carpeta.coverUrl)} alt="" loading="lazy" />
                  ) : (
                    <span aria-hidden="true">{CARAS[i % CARAS.length]}</span>
                  )}
                </span>
                <span className="tama-nido-nombre">{carpeta.name}</span>
                <small>
                  {carpeta.trackCount} {carpeta.trackCount === 1 ? 'cría' : 'crías'}
                </small>
              </button>
            ))}
          </div>
        </section>
      )}
      {vistaTracks.length === 0 ? (
        vacio
      ) : (
        <div className="tama-vivero">
          <aside className="tama-panel-criatura">
            <span className="tama-panel-kicker">CUIDANDO A</span>
            <div className="tama-dispositivo-lib">
              <div className="tama-lcd">
                <span className="tama-cara">{ANIMOS[animo].cara}</span>
                <small>
                  {enPantalla
                    ? `${ANIMOS[animo].texto} · ${enPantalla.title}`
                    : ANIMOS[animo].texto}
                </small>
                <div className="tama-vitalidad" aria-hidden="true">
                  <i />
                </div>
              </div>
              <div className="tama-pie">SAKURA PET · {total} CRIATURAS</div>
            </div>
            <div className="tama-cuidados" aria-label="Cambiar el ánimo">
              <button
                type="button"
                aria-label="Jugar con la criatura"
                onClick={() => setAnimo('happy')}
              >
                A
              </button>
              <button type="button" aria-label="Poner a dormir" onClick={() => setAnimo('sleep')}>
                B
              </button>
              <button type="button" aria-label="Mimar" onClick={() => setAnimo('love')}>
                C
              </button>
            </div>
            <div className="tama-panel-acciones">{acciones(enPantalla)}</div>
          </aside>

          <section className="tama-capsulas">
            <div className="tama-capsulas-cab">
              <span>CRIATURAS DEL VIVERO</span>
              <span>{vistaTracks.length} EN CÁPSULA</span>
            </div>
            <div className="tama-capsulas-grid">
              {vistaTracks.map((track, i) => (
                <article
                  key={track.id}
                  className={`tama-criatura ${seleccionada?.id === track.id ? 'is-activa' : ''}`}
                >
                  <button
                    type="button"
                    data-track-id={track.id}
                    onClick={() => reproducir(track)}
                    onDoubleClick={() => onPresentTrack?.(track)}
                  >
                    <span className="tama-criatura-pantalla">
                      <span className="tama-criatura-cara">{CARAS[i % CARAS.length]}</span>
                      <small>{track.duration_str}</small>
                    </span>
                    <strong>{track.title}</strong>
                    <small>
                      {track.artist} · {track.album}
                    </small>
                  </button>
                  <div className="tama-criatura-acc">{acciones(track)}</div>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
