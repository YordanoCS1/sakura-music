// Vistas propias de los cinco temas nuevos, extraídas de ThemeLibrary
// para que cada rediseño sea local y no pise a los demás temas.
import { useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import type { ThemeLibraryProps } from '../ThemeLibrary';
import type { ScannedTrack } from '../../types';

export interface PropsTemaNuevo extends ThemeLibraryProps {
  theme: ThemeLibraryProps['theme'];
  vistaTracks: ScannedTrack[];
  total: number;
  navCarpetas: ReactNode;
  selectorCarpetas: ReactNode;
  vacio: ReactNode;
  acciones: (track: ScannedTrack) => ReactNode;
}

export function SakuraLibrary(props: PropsTemaNuevo) {
  const [seccionSakura, setSeccionSakura] = useState('Música');
  const [consultaSakura, setConsultaSakura] = useState('');
  const [grupoSakura, setGrupoSakura] = useState<string | null>(null);

  const categorias = [
    ['Música', '♪'],
    ['Álbumes', '▤'],
  ];
  const activa =
    props.vistaTracks.find((t) => t.id === props.activeTrack?.id) ?? props.vistaTracks[0];
  const coincidentes = props.vistaTracks.filter((t) =>
    `${t.title} ${t.artist} ${t.album}`.toLowerCase().includes(consultaSakura.toLowerCase()),
  );
  const agrupar = (clave: (t: ScannedTrack) => string) => {
    const mapa = new Map<string, ScannedTrack[]>();
    for (const t of coincidentes) {
      const k = clave(t) || 'Sin datos';
      mapa.set(k, [...(mapa.get(k) ?? []), t]);
    }
    return [...mapa.entries()];
  };
  const esGrupo = seccionSakura === 'Álbumes';
  const grupos = esGrupo ? agrupar((t) => t.album) : [];
  const lista = coincidentes;

  const portada = (track: ScannedTrack) =>
    track.cover_url ? (
      <img src={props.getCoverSrc(track.cover_url)} alt="" loading="lazy" />
    ) : (
      <span className="sakura-mock-portada-flor" aria-hidden="true">
        桜
      </span>
    );

  const tarjeta = (track: ScannedTrack, i: number) => (
    <article
      key={track.id}
      data-track-id={track.id}
      className={`sakura-mock-card ${props.activeTrack?.id === track.id ? 'is-active' : ''}`}
    >
      <button
        type="button"
        onClick={() => props.onPlayTrack(track)}
        onDoubleClick={() => props.onPresentTrack?.(track)}
      >
        <span className="sakura-mock-portada">{portada(track)}</span>
        {props.activeTrack?.id === track.id && (
          <span className="sakura-mock-estado">
            {props.isPlaying ? '⏸ SONANDO' : '▶ SELECCIONADA'}
            <span className="sakura-mock-progreso">
              <i />
            </span>
          </span>
        )}
        <strong>
          {String(i + 1).padStart(2, '0')} · {track.title}
        </strong>
        <small>
          {track.artist} · {track.album}
        </small>
      </button>
      <div className="sakura-mock-acc">{props.acciones(track)}</div>
    </article>
  );

  return (
    <div className="sakura-library">
      <div className="sakura-mock-panel">
        <div className="sakura-mock-top">
          <div className="sakura-mock-search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              value={consultaSakura}
              onChange={(e) => setConsultaSakura(e.target.value)}
              placeholder="Filtrar esta vista"
              aria-label="Filtrar la biblioteca"
            />
          </div>
          <span className="sakura-mock-count">{props.total} pistas</span>
        </div>

        <div className="sakura-mock-escena">
          <aside className="sakura-mock-bloom">
            <span className="sakura-mock-mini">{activa ? portada(activa) : '桜'}</span>
            <span className="sakura-mock-kicker">BLOOM</span>
            <p>
              Cherry blossom aesthetic. Un jardín nocturno con {props.total} pistas listas para
              florecer.
            </p>
            <button type="button" onClick={props.onShowAll}>
              Moodboard →
            </button>
          </aside>
          <aside className="sakura-mock-arbol" aria-hidden="true">
            <svg viewBox="0 0 560 300" role="presentation">
              <defs>
                <g id="sakura-mock-flor">
                  <ellipse cx="0" cy="-7" rx="4.5" ry="7.5" fill="#ffc4dd" />
                  <ellipse cx="0" cy="-7" rx="4.5" ry="7.5" fill="#ffd9e8" transform="rotate(72)" />
                  <ellipse
                    cx="0"
                    cy="-7"
                    rx="4.5"
                    ry="7.5"
                    fill="#ffc4dd"
                    transform="rotate(144)"
                  />
                  <ellipse
                    cx="0"
                    cy="-7"
                    rx="4.5"
                    ry="7.5"
                    fill="#ffd9e8"
                    transform="rotate(216)"
                  />
                  <ellipse
                    cx="0"
                    cy="-7"
                    rx="4.5"
                    ry="7.5"
                    fill="#ffc4dd"
                    transform="rotate(288)"
                  />
                  <circle r="2.5" fill="#fff" />
                </g>
              </defs>
              <g className="sakura-mock-librero">
                <rect x="300" y="40" width="250" height="250" rx="6" />
                <path d="M300 120 H550 M300 200 H550" />
                <g className="sakura-mock-libros">
                  <rect x="316" y="58" width="14" height="58" />
                  <rect x="334" y="64" width="10" height="52" />
                  <rect x="348" y="54" width="16" height="62" />
                  <rect x="368" y="68" width="12" height="48" />
                  <rect x="420" y="60" width="13" height="56" />
                  <rect x="438" y="66" width="9" height="50" />
                  <rect x="452" y="56" width="15" height="60" />
                  <rect x="316" y="140" width="12" height="56" />
                  <rect x="332" y="148" width="16" height="48" />
                  <rect x="352" y="136" width="10" height="60" />
                  <rect x="430" y="142" width="14" height="54" />
                  <rect x="448" y="150" width="10" height="46" />
                </g>
              </g>
              <g className="sakura-mock-ramas">
                <path d="M210 300 C205 230 190 190 165 150" />
                <path d="M190 210 C145 170 105 150 65 130" />
                <path d="M165 150 C135 110 110 85 80 55" />
                <path d="M165 150 C215 110 255 85 300 65" />
                <path d="M210 300 C255 250 290 225 340 205" />
              </g>
              <g className="sakura-mock-flores">
                {[
                  [165, 150],
                  [135, 115],
                  [105, 85],
                  [80, 55],
                  [65, 130],
                  [110, 145],
                  [300, 65],
                  [260, 85],
                  [225, 105],
                  [340, 205],
                  [300, 220],
                  [255, 235],
                  [190, 210],
                  [210, 250],
                  [120, 180],
                  [245, 145],
                ].map(([x, y], i) => (
                  <use key={i} href="#sakura-mock-flor" x={x} y={y} />
                ))}
              </g>
            </svg>
          </aside>
        </div>

        <div className="sakura-mock-categorias">
          {categorias.map(([nombre, icono]) => (
            <button
              key={nombre}
              type="button"
              className={seccionSakura === nombre ? 'is-activo' : ''}
              onClick={() => {
                setSeccionSakura(nombre);
                setGrupoSakura(null);
              }}
            >
              <span className="sakura-mock-marco" aria-hidden="true">
                {icono}
              </span>
              <small>{nombre}</small>
            </button>
          ))}
        </div>

        <div className="sakura-mock-seccion">
          <div className="sakura-mock-titulo-seccion">
            <h2>{grupoSakura ?? seccionSakura}</h2>
            {grupoSakura && (
              <button type="button" onClick={() => setGrupoSakura(null)}>
                ← Todos los {seccionSakura.toLowerCase()}
              </button>
            )}
          </div>
          {esGrupo ? (
            grupos.length === 0 ? (
              props.vacio
            ) : grupoSakura ? (
              <div className="sakura-mock-cards">
                {(grupos.find(([nombre]) => nombre === grupoSakura)?.[1] ?? []).map((t, i) =>
                  tarjeta(t, i),
                )}
              </div>
            ) : (
              <div className="sakura-mock-cards">
                {grupos.map(([nombre, items]) => (
                  <article key={nombre} className="sakura-mock-card sakura-mock-grupo">
                    <button type="button" onClick={() => setGrupoSakura(nombre)}>
                      <span className="sakura-mock-portada">{portada(items[0])}</span>
                      <strong>{nombre}</strong>
                      <small>{items.length} pistas</small>
                      <span className="sakura-mock-abrir">Ver grupo →</span>
                    </button>
                  </article>
                ))}
              </div>
            )
          ) : lista.length === 0 ? (
            props.vacio
          ) : (
            <div className="sakura-mock-cards">{lista.map(tarjeta)}</div>
          )}
        </div>
        {props.selectorCarpetas}
      </div>
    </div>
  );
}

export function LotoLibrary(props: PropsTemaNuevo) {
  return (
    <div className="loto-library">
      <header className="loto-lib-cabecera">
        <div>
          <small>蓮 · TRÍPTICO DE SEDA</small>
          <h1>Pergamino Imperial</h1>
        </div>
        {props.navCarpetas}
        <span className="loto-lib-count">{props.total} rollos</span>
      </header>
      {props.selectorCarpetas}
      <div className="loto-birobo">
        <aside className="loto-aleta">
          <span className="loto-aleta-kanji">蓮</span>
          <small>SEDA & ORO</small>
          <span className="loto-aleta-linea" />
          <small>SALA DE ROLLOS</small>
        </aside>
        <div className="loto-rollos">
          {props.vistaTracks.map((track, i) => (
            <article
              key={track.id}
              data-track-id={track.id}
              className={`loto-rollo ${props.activeTrack?.id === track.id ? 'is-active' : ''}`}
            >
              <span className="loto-rollo-cinta" aria-hidden="true" />
              <button
                type="button"
                className="loto-rollo-btn"
                onClick={() => props.onPlayTrack(track)}
                onDoubleClick={() => props.onPresentTrack?.(track)}
              >
                <span className="loto-rollo-cover">
                  {track.cover_url ? (
                    <img src={props.getCoverSrc(track.cover_url)} alt="" />
                  ) : (
                    <span aria-hidden="true">🪷</span>
                  )}
                  <span className="loto-rollo-sello" aria-hidden="true">
                    蓮
                  </span>
                </span>
                <strong>{track.title}</strong>
                <small>
                  {track.artist} · {track.album}
                </small>
                <span className="loto-rollo-regla" aria-hidden="true" />
                <small className="loto-rollo-dur">
                  {String(i + 1).padStart(2, '0')} · {track.duration_str}
                </small>
              </button>
              <div className="loto-acc">{props.acciones(track)}</div>
            </article>
          ))}
        </div>
        <aside className="loto-aleta loto-aleta-der">
          <small> Colección local </small>
          <span className="loto-aleta-sello" aria-hidden="true">
            金
          </span>
        </aside>
      </div>
    </div>
  );
}

export function UkiyoLibrary(props: PropsTemaNuevo) {
  return (
    <div className="ukiyo-library">
      <header className="ukiyo-lib-cabecera">
        <span className="ukiyo-sello">波</span>
        <div>
          <small>富嶽三十六景 · rollo lateral</small>
          <h1>Estampas Musicales</h1>
        </div>
        {props.navCarpetas}
        <span className="ukiyo-lib-count">{props.total} láminas</span>
      </header>
      {props.selectorCarpetas}
      <div className="ukiyo-rollo-lateral">
        {props.vistaTracks.map((track) => (
          <article
            key={track.id}
            data-track-id={track.id}
            className={`ukiyo-lamina ${props.activeTrack?.id === track.id ? 'is-active' : ''}`}
          >
            <svg className="ukiyo-lamina-ola" viewBox="0 0 300 120" fill="none" aria-hidden="true">
              <path
                d="M0 120 L0 60 Q60 10 120 65 Q170 110 220 55 Q260 15 300 70 L300 120 Z"
                fill="#163a5f"
              />
              <path d="M0 90 Q80 50 150 95 Q220 135 300 80 L300 120 L0 120 Z" fill="#2c5f8a" />
              <path
                d="M150 50 Q175 28 205 55"
                stroke="#fff9ec"
                strokeWidth="7"
                strokeLinecap="round"
              />
            </svg>
            <span className="ukiyo-lamina-sello" aria-hidden="true">
              波
            </span>
            <button
              type="button"
              className="ukiyo-lamina-btn"
              onClick={() => props.onPlayTrack(track)}
              onDoubleClick={() => props.onPresentTrack?.(track)}
            >
              <span className="ukiyo-cover">
                {track.cover_url ? (
                  <img src={props.getCoverSrc(track.cover_url)} alt="" />
                ) : (
                  <span aria-hidden="true">波</span>
                )}
              </span>
              <span className="ukiyo-cartucho">
                <strong>{track.title}</strong>
                <small>
                  {track.artist} · {track.duration_str}
                </small>
              </span>
            </button>
            <div className="ukiyo-acc">{props.acciones(track)}</div>
          </article>
        ))}
      </div>
      <p className="ukiyo-pie-rollo">Deslizá el rollo para recorrer las estampas →</p>
    </div>
  );
}

export function ViniloLibrary(props: PropsTemaNuevo) {
  const activa =
    props.vistaTracks.find((t) => t.id === props.activeTrack?.id) ?? props.vistaTracks[0];
  return (
    <div className="vinilo-library">
      <header className="vinilo-lib-cabecera">
        <div>
          <small>33 RPM · estantería analógica</small>
          <h1>Fundas de Vinilo</h1>
        </div>
        {props.navCarpetas}
        <span className="vinilo-lib-count">{props.total} LPs</span>
      </header>
      {props.selectorCarpetas}
      <div className="vinilo-estante">
        {props.vistaTracks.map((track, i) => (
          <article
            key={track.id}
            data-track-id={track.id}
            className={`vinilo-funda ${props.activeTrack?.id === track.id ? 'is-active' : ''}`}
            style={{ '--funda': i } as CSSProperties}
          >
            <span className="vinilo-disco-asoma" aria-hidden="true" />
            <button
              type="button"
              className="vinilo-funda-btn"
              onClick={() => props.onPlayTrack(track)}
              onDoubleClick={() => props.onPresentTrack?.(track)}
            >
              <span className="vinilo-cover">
                {track.cover_url ? (
                  <img src={props.getCoverSrc(track.cover_url)} alt="" />
                ) : (
                  <span aria-hidden="true">◉</span>
                )}
                <span className="vinilo-cover-brillo" aria-hidden="true" />
              </span>
              <span className="vinilo-etiqueta">
                <strong>
                  {String(i + 1).padStart(2, '0')} · {track.title}
                </strong>
                <small>
                  {track.artist} · {track.album}
                </small>
                <small className="vinilo-rpm">
                  {props.activeTrack?.id === track.id ? '● SONANDO' : track.duration_str}
                </small>
              </span>
            </button>
            <div className="vinilo-acc">{props.acciones(track)}</div>
          </article>
        ))}
      </div>
      {activa && (
        <div className="vinilo-plato-activo">
          <span className="vinilo-plato-disco" aria-hidden="true" />
          <span className="vinilo-plato-centro" aria-hidden="true">
            {activa.cover_url ? <img src={props.getCoverSrc(activa.cover_url)} alt="" /> : '◉'}
          </span>
          <div>
            <small>EN EL PLATO</small>
            <strong>{activa.title}</strong>
            <span>{activa.artist} · 33⅓ RPM</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function KaresansuiLibrary(props: PropsTemaNuevo) {
  return (
    <div className="karesansui-library">
      <header className="karesansui-lib-cabecera">
        <div>
          <small>枯山水 · jardín de arena</small>
          <h1>Piedras de Paso</h1>
        </div>
        {props.navCarpetas}
        <span className="karesansui-lib-count">{props.total} piedras</span>
      </header>
      {props.selectorCarpetas}
      <div className="zen-jardin">
        <div className="zen-arena" aria-hidden="true" />
        <span className="zen-roca-mayor" aria-hidden="true" />
        {props.vistaTracks.map((track, i) => (
          <article
            key={track.id}
            data-track-id={track.id}
            className={`zen-piedra ${props.activeTrack?.id === track.id ? 'is-active' : ''}`}
            style={{ '--piedra': i } as React.CSSProperties}
          >
            <button
              type="button"
              className="zen-piedra-btn"
              onClick={() => props.onPlayTrack(track)}
              onDoubleClick={() => props.onPresentTrack?.(track)}
            >
              <span className="zen-piedra-cover">
                {track.cover_url ? (
                  <img src={props.getCoverSrc(track.cover_url)} alt="" />
                ) : (
                  <span aria-hidden="true">石</span>
                )}
              </span>
              <span className="zen-piedra-info">
                <small>PIEDRA {String(i + 1).padStart(2, '0')}</small>
                <strong>{track.title}</strong>
                <small>
                  {track.artist} · {track.duration_str}
                </small>
              </span>
            </button>
            <div className="zen-acc">{props.acciones(track)}</div>
          </article>
        ))}
      </div>
    </div>
  );
}
