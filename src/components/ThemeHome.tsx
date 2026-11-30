import { useRef, useState, type ChangeEvent } from 'react';
import { ArrowRight, ImagePlus, Search, DownloadCloud, Settings, X } from 'lucide-react';
import type { AppTab, ScannedTrack, ThemeMode } from '../types';

interface ThemeHomeProps {
  theme: ThemeMode;
  trackCount: number;
  tracks: ScannedTrack[];
  getCoverSrc: (coverUrl: string | null) => string;
  onNavigate: (tab: AppTab) => void;
}

const CLAVE_IMAGEN = 'sakura_byobu_home_image';
const CLAVE_PORTADA = 'sakura_byobu_home_cover';
const LIMITE_BYTES = 1_500_000;

/** Portada de inicio propia de los temas orientalistas. */
export default function ThemeHome({
  theme,
  trackCount,
  tracks,
  getCoverSrc,
  onNavigate,
}: ThemeHomeProps) {
  const [imagen, setImagen] = useState<string | null>(() => localStorage.getItem(CLAVE_IMAGEN));
  const [portada, setPortada] = useState<string | null>(() => localStorage.getItem(CLAVE_PORTADA));
  const [error, setError] = useState<string | null>(null);
  const [animoKawaii, setAnimoKawaii] = useState<'idle' | 'happy' | 'sleep' | 'love'>('idle');
  const [jugandoArcade, setJugandoArcade] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  if (
    theme !== 'sumie' &&
    theme !== 'byobu' &&
    theme !== 'shoji' &&
    theme !== 'origami' &&
    theme !== 'swiss' &&
    theme !== 'sumiink' &&
    theme !== 'moonlit' &&
    theme !== 'ledger' &&
    theme !== 'shonen' &&
    theme !== 'ghost' &&
    theme !== 'samurai' &&
    theme !== 'kawaii' &&
    theme !== 'manga' &&
    theme !== 'space' &&
    theme !== 'sakura' &&
    theme !== 'loto' &&
    theme !== 'ukiyo' &&
    theme !== 'vinilo' &&
    theme !== 'karesansui' &&
    theme !== 'arcade' &&
    theme !== 'zine'
  ) {
    return null;
  }

  const elegirImagen = (e: ChangeEvent<HTMLInputElement>) => {
    const archivo = e.target.files?.[0];
    e.target.value = '';
    if (!archivo) return;
    if (!archivo.type.startsWith('image/')) {
      setError('Seleccione un archivo de imagen.');
      return;
    }
    if (archivo.size > LIMITE_BYTES) {
      setError('La imagen debe pesar menos de 1,5 MB.');
      return;
    }
    const lector = new FileReader();
    lector.onload = () => {
      const datos = String(lector.result);
      try {
        localStorage.setItem(CLAVE_IMAGEN, datos);
        localStorage.removeItem(CLAVE_PORTADA);
        setImagen(datos);
        setPortada(null);
        setError(null);
      } catch {
        setError('No se pudo guardar la imagen (muy grande para este navegador).');
      }
    };
    lector.readAsDataURL(archivo);
  };

  const usarPortada = (src: string) => {
    localStorage.setItem(CLAVE_PORTADA, src);
    localStorage.removeItem(CLAVE_IMAGEN);
    setPortada(src);
    setImagen(null);
    setError(null);
  };

  const quitarImagen = () => {
    localStorage.removeItem(CLAVE_IMAGEN);
    localStorage.removeItem(CLAVE_PORTADA);
    setImagen(null);
    setPortada(null);
    setError(null);
  };

  const fondo = imagen ?? portada;
  const cssUrl = (src: string) => `url("${src.replace(/"/g, '%22')}")`;
  const portadas = tracks.filter((t) => t.cover_url).slice(0, 8);

  if (theme === 'sakura') {
    const destacada = tracks.find((t) => t.cover_url) ?? tracks[0];
    const flores = [
      [150, 170],
      [215, 120],
      [290, 150],
      [360, 105],
      [420, 155],
      [185, 235],
      [260, 205],
      [335, 230],
      [400, 215],
      [245, 270],
      [320, 285],
      [375, 265],
    ];
    return (
      <div className="sakura-home">
        <div className="sakura-home-copia">
          <span className="sakura-home-kicker">桜 · HANAMI LOCAL</span>
          <h1>La primavera de tu música</h1>
          <p>
            Un cerezo dibujado, pétalos en calma y <strong>{trackCount}</strong> pistas floreciendo
            en tu biblioteca.
          </p>
          <div className="sakura-home-acciones">
            <button type="button" className="is-primary" onClick={() => onNavigate('library')}>
              Explorar el jardín <ArrowRight className="w-4 h-4" />
            </button>
            <button type="button" onClick={() => onNavigate('search')}>
              <Search className="w-4 h-4" /> Buscar música
            </button>
          </div>
          {destacada && (
            <button
              type="button"
              className="sakura-home-destacada"
              onClick={() => onNavigate('library')}
            >
              <span className="sakura-home-destacada-cover">
                {destacada.cover_url ? (
                  <img src={getCoverSrc(destacada.cover_url)} alt="" />
                ) : (
                  <span aria-hidden="true">桜</span>
                )}
              </span>
              <span className="sakura-home-destacada-texto">
                <small>FLOR DESTACADA</small>
                <strong>{destacada.title}</strong>
                <em>{destacada.artist}</em>
              </span>
            </button>
          )}
        </div>
        <div className="sakura-home-arbol" aria-hidden="true">
          <svg viewBox="0 0 520 420" role="presentation">
            <defs>
              <g id="sakura-flor-svg">
                <ellipse cx="0" cy="-13" rx="8" ry="13" fill="#ffd9e8" transform="rotate(0)" />
                <ellipse cx="0" cy="-13" rx="8" ry="13" fill="#ffc4dd" transform="rotate(72)" />
                <ellipse cx="0" cy="-13" rx="8" ry="13" fill="#ffd9e8" transform="rotate(144)" />
                <ellipse cx="0" cy="-13" rx="8" ry="13" fill="#ffc4dd" transform="rotate(216)" />
                <ellipse cx="0" cy="-13" rx="8" ry="13" fill="#ffd9e8" transform="rotate(288)" />
                <circle r="5" fill="#fff" />
              </g>
            </defs>
            <g className="sakura-troncos">
              <path d="M268 420 C266 340 258 300 240 260" />
              <path d="M258 330 C290 290 330 270 372 240" />
              <path d="M250 300 C218 268 180 256 145 230" />
              <path d="M240 260 C216 222 188 202 155 176" />
              <path d="M372 240 C402 208 418 188 445 162" />
              <path d="M240 260 C250 216 266 188 282 155" />
              <path d="M300 285 C330 262 352 250 384 236" />
            </g>
            <g className="sakura-copas">
              {flores.map(([x, y], i) => (
                <use key={i} href="#sakura-flor-svg" x={x} y={y} />
              ))}
            </g>
          </svg>
        </div>
      </div>
    );
  }

  if (theme === 'loto') {
    const destacada = tracks[0];
    return (
      <div className="loto-triptico-home">
        <aside className="loto-panel loto-izq">
          <div>
            <small>TRÍPTICO IMPERIAL</small>
            <h2>Palacio de Loto</h2>
            <div className="loto-nav-v">
              <button type="button" onClick={() => onNavigate('library')}>
                I · Biblioteca de Seda
              </button>
              <button type="button" onClick={() => onNavigate('playlists')}>
                II · Listas Imperiales
              </button>
              <button type="button" onClick={() => onNavigate('search')}>
                III · Buscar Música
              </button>
              <button type="button" onClick={() => onNavigate('settings')}>
                IV · Ajustes
              </button>
            </div>
          </div>
          <span>SEDA & ORO · {trackCount} PISTAS</span>
        </aside>

        <section className="loto-panel loto-centro">
          <small>CENTRO DEL BIOMBO</small>
          <div className="loto-flor" aria-hidden="true">
            🪷
          </div>
          <div>
            <h1>{destacada ? destacada.title : 'Loto de Medianoche'}</h1>
            <p>{destacada ? `${destacada.artist} · ${destacada.album}` : 'Colección local'}</p>
            <button type="button" className="loto-btn" onClick={() => onNavigate('library')}>
              Abrir pergamino <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        <aside className="loto-panel loto-der">
          <div>
            <small>PERGAMINO RECIENTE</small>
            <div className="loto-recientes">
              {tracks.slice(0, 5).map((t, i) => (
                <div key={t.id} className="loto-reciente-fila">
                  <span>
                    {String(i + 1).padStart(2, '0')} · {t.title}
                  </span>
                  <small>{t.duration_str}</small>
                </div>
              ))}
            </div>
          </div>
          <span className="loto-sello" aria-hidden="true">
            蓮
          </span>
        </aside>
      </div>
    );
  }

  if (theme === 'ukiyo') {
    return (
      <div className="ukiyo-ola-home">
        <div className="ukiyo-fuji" aria-hidden="true" />
        <svg className="ukiyo-ola-svg" viewBox="0 0 900 420" fill="none" aria-hidden="true">
          <path
            d="M0 420 L0 180 C120 70 280 20 390 95 C430 120 435 165 390 190 C320 225 270 185 320 140 C240 125 165 180 225 255 C315 350 510 265 690 295 C790 310 855 355 900 390 L900 420 Z"
            fill="#163a5f"
          />
          <path
            d="M0 245 C140 165 265 215 360 285 C480 370 675 305 900 375 L900 420 L0 420 Z"
            fill="#2c5f8a"
          />
          <path
            d="M290 70 Q340 40 395 88 Q435 120 405 162"
            stroke="#fff9ec"
            strokeWidth="14"
            strokeLinecap="round"
          />
        </svg>
        <div className="ukiyo-principal">
          <div className="ukiyo-cartucho">
            <small>富嶽三十六景 · UKIYO-E</small>
            <h1>La Gran Ola sonora</h1>
            <p>
              Xilografía de papel ocre, azul de Prusia y un rollo lateral vertical con sello
              bermellón ({trackCount} piezas).
            </p>
            <div className="ukiyo-acciones">
              <button type="button" onClick={() => onNavigate('library')}>
                Abrir estampas <ArrowRight className="w-4 h-4" />
              </button>
              <button type="button" onClick={() => onNavigate('search')}>
                Buscar
              </button>
            </div>
          </div>
        </div>
        <aside className="ukiyo-kakemono" aria-hidden="true">
          <span className="ukiyo-sello">波</span>
          <span className="ukiyo-kanji">神奈川沖浪裏</span>
        </aside>
      </div>
    );
  }

  if (theme === 'vinilo') {
    const primera = tracks[0];
    return (
      <div className="vinilo-3d-home">
        <section className="vinilo-plato-lado">
          <div className="vinilo-brazo" aria-hidden="true" />
          <div className="vinilo-disco">
            <div className="vinilo-etiqueta">
              {primera?.cover_url ? (
                <img src={getCoverSrc(primera.cover_url)} alt="" />
              ) : (
                <span>
                  SIDE A
                  <br />
                  33 RPM
                </span>
              )}
            </div>
          </div>
          <p className="vinilo-plato-pie">
            <strong>{primera ? primera.title : 'Plato Analógico'}</strong> · {trackCount} discos
          </p>
        </section>
        <section className="vinilo-fundas-lado">
          <small>ESTANTERÍA ANALÓGICA 3D</small>
          <h1>Fundas de Vinilo</h1>
          <div className="vinilo-pila">
            {tracks.slice(0, 4).map((t, i) => (
              <button
                key={t.id}
                type="button"
                className={`vinilo-funda ${i === 0 ? 'is-on' : ''}`}
                onClick={() => onNavigate('library')}
              >
                <div>
                  <strong>
                    {String(i + 1).padStart(2, '0')} · {t.title}
                  </strong>
                  <span>
                    {t.artist} · {t.duration_str}
                  </span>
                </div>
                <em>{i === 0 ? '● 33 RPM' : 'ABRIR'}</em>
              </button>
            ))}
          </div>
          <button type="button" className="vinilo-cta" onClick={() => onNavigate('library')}>
            Explorar estantería completa <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      </div>
    );
  }

  if (theme === 'karesansui') {
    const primera = tracks[0];
    return (
      <div className="karesansui-home">
        <div className="karesansui-marco">
          <div className="karesansui-top">
            <strong>枯山水 · JARDÍN DE ARENA RASTRILLADA</strong>
            <span>{trackCount} PIEDRAS EN EL JARDÍN</span>
          </div>
          <button
            type="button"
            className="karesansui-roca"
            onClick={() => onNavigate('library')}
            title="Entrar a la biblioteca"
          >
            <small>EN LA ROCA CENTRAL</small>
            <h1>{primera ? primera.title : 'Silencio en Ryōan-ji'}</h1>
            <span>{primera ? `${primera.artist} · ${primera.duration_str}` : 'Abrir jardín'}</span>
          </button>
          <div className="karesansui-piedras">
            <button type="button" onClick={() => onNavigate('library')}>
              Piedra 01 · Biblioteca
            </button>
            <button type="button" onClick={() => onNavigate('search')}>
              Piedra 02 · Buscar
            </button>
            <button type="button" onClick={() => onNavigate('playlists')}>
              Piedra 03 · Listas
            </button>
            <button type="button" onClick={() => onNavigate('settings')}>
              Piedra 04 · Ajustes
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (theme === 'sumie') {
    return (
      <div className="sumie-home">
        <button
          type="button"
          className="sumie-home-enso"
          onClick={() => onNavigate('library')}
          aria-label="Abrir biblioteca"
          title="Abrir biblioteca"
        >
          <span>桜</span>
        </button>
        <p className="sumie-home-kicker">桜 · Estudio de tinta</p>
        <h1>Bienvenido a la tinta</h1>
        <p className="sumie-home-copy">
          Su música dispuesta como un pergamino. Seleccione una carpeta y el recorrido comienza.
        </p>
        <div className="sumie-home-actions">
          <button type="button" onClick={() => onNavigate('library')}>
            Abrir biblioteca <ArrowRight className="w-4 h-4" />
          </button>
          <button type="button" onClick={() => onNavigate('search')}>
            <Search className="w-4 h-4" /> Buscar música
          </button>
        </div>
        <p className="sumie-home-stat">{trackCount} piezas en la colección · 100% local</p>
      </div>
    );
  }

  if (theme === 'shoji') {
    return (
      <div className="shoji-home">
        <span className="shoji-riel" aria-hidden="true" />
        <div className="shoji-paneles">
          <section className="shoji-pano shoji-pano-kanji">
            <span className="shoji-pano-glifo">静</span>
            <span className="shoji-pano-sello">桜</span>
          </section>
          <section className="shoji-pano">
            <span className="shoji-pano-num">01 / BIENVENIDO</span>
            <h1>El espacio entre las cosas</h1>
            <p>Una interfaz de papel y madera. Cada canción tiene su lugar detrás de un panel.</p>
          </section>
          <section className="shoji-pano">
            <span className="shoji-pano-num">02 / COLECCIÓN</span>
            <div className="shoji-datos">
              <div>
                <strong>{trackCount}</strong>
                <small>piezas</small>
              </div>
              <div>
                <strong>100%</strong>
                <small>local</small>
              </div>
            </div>
            <p>Deslizá los paneles y encontrá su música sin ruido.</p>
          </section>
          <section className="shoji-pano shoji-pano-cta">
            <button type="button" onClick={() => onNavigate('library')}>
              Abrir biblioteca →
            </button>
            <button type="button" onClick={() => onNavigate('search')}>
              Buscar música →
            </button>
          </section>
        </div>
        <span className="shoji-riel" aria-hidden="true" />
      </div>
    );
  }

  if (theme === 'origami') {
    return (
      <div className="origami-home">
        <div className="origami-figura" aria-hidden="true">
          <span className="origami-ala origami-ala-uno" />
          <span className="origami-ala origami-ala-dos" />
          <span className="origami-cuerpo" />
          <span className="origami-cola" />
        </div>
        <div className="origami-pasos">
          <span>PLEGADO 01 / 04</span>
          <span className="origami-linea" />
          <span>ORIGAMI</span>
        </div>
        <div className="origami-texto">
          <h1>Todo se pliega hacia la música</h1>
          <p>Una interfaz ligera, de papel doblado. Cada álbum es una figura esperando abrirse.</p>
          <div className="origami-acciones">
            <button type="button" onClick={() => onNavigate('library')}>
              Abrir biblioteca
            </button>
            <button type="button" onClick={() => onNavigate('search')}>
              Buscar música
            </button>
          </div>
          <p className="origami-nota">{trackCount} piezas en la colección</p>
        </div>
      </div>
    );
  }

  if (theme === 'swiss') {
    return (
      <div className="swiss-home">
        <div className="swiss-poster">
          <div className="swiss-poster-cab">
            <span>SAKURA / MUSIC LIBRARY</span>
            <span>NO. 01 — 2026</span>
          </div>
          <div className="swiss-poster-cuerpo">
            <div className="swiss-poster-num">01</div>
            <div className="swiss-poster-tipo">
              <span className="swiss-poster-kicker">SWISS · MINIMAL</span>
              <h1>
                Música
                <br />
                sin ruido
              </h1>
              <p>Lo esencial. Cuadrícula, tipografía y su colección. Nada más, nada menos.</p>
            </div>
          </div>
          <div className="swiss-poster-pie">
            <div className="swiss-poster-stat">
              <strong>{trackCount}</strong>
              <span>PIEZAS</span>
            </div>
            <div className="swiss-poster-stat">
              <strong>100%</strong>
              <span>LOCAL</span>
            </div>
            <button type="button" onClick={() => onNavigate('library')}>
              Abrir biblioteca →
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (theme === 'sumiink') {
    return (
      <div className="sumiink-home">
        <div className="sumiink-pergamino">
          <span className="sumiink-rodillo sumiink-rodillo-arriba" aria-hidden="true" />
          <div className="sumiink-hoja">
            <span className="sumiink-kanji" aria-hidden="true">
              墨
            </span>
            <span className="sumiink-kicker">SUMI · INK</span>
            <h1>La tinta lo dice todo</h1>
            <p>
              Una sola pincelada basta. Su música en blanco y negro, sin adornos que la aparten.
            </p>
            <span className="sumiink-pincelada" aria-hidden="true" />
            <div className="sumiink-acciones">
              <button type="button" onClick={() => onNavigate('library')}>
                Abrir biblioteca
              </button>
              <button type="button" onClick={() => onNavigate('search')}>
                Buscar música
              </button>
            </div>
            <p className="sumiink-dato">{trackCount} piezas · blanco y negro</p>
          </div>
          <span className="sumiink-rodillo sumiink-rodillo-abajo" aria-hidden="true" />
        </div>
      </div>
    );
  }

  if (theme === 'moonlit') {
    return (
      <div className="moonlit-home">
        <div className="moonlit-cielo-fondo" aria-hidden="true">
          <span className="moonlit-luna-grande" />
          <span className="moonlit-brillo s1" />
          <span className="moonlit-brillo s2" />
          <span className="moonlit-brillo s3" />
          <span className="moonlit-brillo s4" />
          <span className="moonlit-brillo s5" />
          <span className="moonlit-horizonte" />
          <span className="moonlit-reflejo" />
        </div>
        <div className="moonlit-contenido">
          <p className="moonlit-kicker">MOONLIT · NOCHE</p>
          <h1>Escuche bajo la luna</h1>
          <p>Todo en calma, todo azul. Su música flotando en la noche.</p>
          <div className="moonlit-acciones">
            <button type="button" onClick={() => onNavigate('library')}>
              Abrir biblioteca
            </button>
            <button type="button" onClick={() => onNavigate('search')}>
              Buscar música
            </button>
          </div>
          <p className="moonlit-dato">{trackCount} piezas · 100% local</p>
        </div>
      </div>
    );
  }

  if (theme === 'ledger') {
    return (
      <div className="ledger-home">
        <div className="ledger-libro-home">
          <section className="ledger-pagina-home ledger-izq">
            <span className="ledger-cabecera">LIBRO MAYOR / 01</span>
            <h1>Toda canción queda registrada</h1>
            <p>
              Fechas, artistas, álbumes. Un libro mayor de su música, escrito a máquina y sellado en
              rojo.
            </p>
            <button type="button" onClick={() => onNavigate('library')}>
              Abrir biblioteca →
            </button>
          </section>
          <section className="ledger-pagina-home ledger-der">
            <span className="ledger-cabecera">REGISTRO DE HOY</span>
            <div className="ledger-fila-home">
              <span>PIEZAS</span>
              <strong>{trackCount}</strong>
            </div>
            <div className="ledger-fila-home">
              <span>ESTADO</span>
              <strong>ACTIVO</strong>
            </div>
            <div className="ledger-fila-home">
              <span>UBICACIÓN</span>
              <strong>LOCAL</strong>
            </div>
            <span className="ledger-sello-home" aria-hidden="true">
              桜
            </span>
          </section>
        </div>
      </div>
    );
  }

  if (theme === 'shonen') {
    return (
      <div className="shonen-home">
        <div className="shonen-luz" aria-hidden="true" />
        <div className="shonen-panel">
          <span className="shonen-kicker">SHŌNEN · CAPÍTULO 01</span>
          <h1>
            ¡Dale <em>todo!</em>
          </h1>
          <p>
            Cada día es una pelea, cada canción una oportunidad de superarse. Póngase el uniforme y
            acceda al combate.
          </p>
          <div className="shonen-acciones">
            <button type="button" onClick={() => onNavigate('library')}>
              Abrir biblioteca →
            </button>
            <button type="button" onClick={() => onNavigate('search')}>
              Buscar música
            </button>
          </div>
          <p className="shonen-dato">{trackCount} pistas · entrenamiento diario</p>
        </div>
        <div className="shonen-vigneta" aria-hidden="true">
          <span className="shonen-grito">AAAAAA!</span>
          <span className="shonen-silueta">⚡</span>
          <span className="shonen-lineas" />
        </div>
      </div>
    );
  }

  if (theme === 'ghost') {
    return (
      <div className="ghost-home">
        <span className="ghost-niebla s1" aria-hidden="true" />
        <span className="ghost-niebla s2" aria-hidden="true" />
        <span className="ghost-luna" aria-hidden="true" />
        <div className="ghost-figura" aria-hidden="true">
          <span>☻</span>
        </div>
        <div className="ghost-panel">
          <span className="ghost-kicker">GHOST · ECOS DEL PASADO</span>
          <h1>Lo que quedó sonando</h1>
          <p>
            Voces que vuelven entre niebla. Su biblioteca es un cementerio de buenos momentos
            esperando una nueva reproducción.
          </p>
          <div className="ghost-acciones">
            <button type="button" onClick={() => onNavigate('library')}>
              Abrir biblioteca
            </button>
            <button type="button" onClick={() => onNavigate('search')}>
              Buscar música
            </button>
          </div>
          <p className="ghost-dato">{trackCount} ecos · 100% local</p>
        </div>
      </div>
    );
  }

  if (theme === 'samurai') {
    return (
      <div className="samurai-home">
        <div className="samurai-patio">
          <span className="samurai-sol" aria-hidden="true" />
          <span className="samurai-suelo" aria-hidden="true" />
          <div className="samurai-guerrero" aria-hidden="true">
            侍
          </div>
        </div>
        <div className="samurai-panel">
          <span className="samurai-kicker">侍 · CAMINO DEL GUERRERO</span>
          <h1>El sonido del acero</h1>
          <p>
            disciplina, silencio y un golpe preciso. Su biblioteca es un dojo donde cada canción es
            una forma que dominar.
          </p>
          <div className="samurai-acciones">
            <button type="button" onClick={() => onNavigate('library')}>
              Abrir biblioteca
            </button>
            <button type="button" onClick={() => onNavigate('search')}>
              Buscar música
            </button>
          </div>
          <p className="samurai-dato">{trackCount} formas · lacado y oro</p>
        </div>
      </div>
    );
  }

  if (theme === 'space') {
    const canales = [
      { id: 'entrada', etiqueta: 'ENTRADA', valor: 'FUENTE' },
      { id: 'ganancia', etiqueta: 'GANANCIA', valor: '+6 dB' },
      { id: 'ecualizador', etiqueta: 'ECUALIZADOR', valor: 'PLANO' },
      { id: 'salida', etiqueta: 'SALIDA', valor: 'MASTER' },
    ];
    return (
      <div className="estudio-home space-home">
        <div className="estudio-rejilla" aria-hidden="true" />
        <section className="estudio-consola">
          <div className="estudio-cabecera">
            <span>EST · 01</span>
            <small>SAKURA MUSIC · ESTUDIO LOCAL</small>
          </div>
          <p className="estudio-kicker">MEZCLA · BIBLIOTECA · MASTER</p>
          <h1>
            EST<span>DIO</span>
          </h1>
          <p className="estudio-copy">
            Su biblioteca en la consola. Cada pista es un canal, cada álbum una sesión, y el máster
            suena como desee.
          </p>
          <div className="estudio-medidor" aria-hidden="true">
            {[72, 84, 58, 91, 66, 78, 48, 88, 62, 74, 55, 80].map((nivel, i) => (
              <i key={i} style={{ height: `${nivel}%` }} />
            ))}
          </div>
          <div className="estudio-acciones">
            <button type="button" onClick={() => onNavigate('library')}>
              Abrir biblioteca <ArrowRight className="w-4 h-4" />
            </button>
            <button type="button" onClick={() => onNavigate('search')}>
              <Search className="w-4 h-4" /> Buscar música
            </button>
          </div>
          <p className="estudio-dato">
            {trackCount} CANALES LISTOS · 48 kHz · 24 BIT · SIN CONEXIÓN
          </p>
        </section>
        <aside className="estudio-panel">
          <div className="estudio-panel-head">
            <span>RACK · 01</span>
            <strong>CANALES</strong>
          </div>
          {canales.map((canal, i) => (
            <div key={canal.id} className="estudio-strip">
              <span className="estudio-strip-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="estudio-strip-nombre">{canal.etiqueta}</span>
              <span className="estudio-strip-fader" aria-hidden="true">
                <i style={{ top: `${12 + i * 14}%` }} />
              </span>
              <small>{canal.valor}</small>
            </div>
          ))}
          <div className="estudio-leds" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <i key={i} />
            ))}
          </div>
        </aside>
      </div>
    );
  }

  if (theme === 'manga') {
    const capitulos: { id: AppTab; label: string; numero: string }[] = [
      { id: 'home', label: 'Inicio', numero: '01' },
      { id: 'library', label: 'Biblioteca', numero: '02' },
      { id: 'search', label: 'Buscar', numero: '03' },
      { id: 'queue', label: 'Cola', numero: '04' },
      { id: 'playlists', label: 'Listas', numero: '05' },
      { id: 'settings', label: 'Ajustes', numero: '06' },
    ];
    return (
      <div className="manga-home">
        <div className="manga-lineas" aria-hidden="true" />
        <section className="manga-portada">
          <div className="manga-cabecera">
            <span>第 01 話</span>
            <small>SAKURA MUSIC · VOL. 01</small>
          </div>
          <div className="manga-titulo">
            <span className="manga-grito">¡TU MÚSICA!</span>
            <h1>
              CAPÍTULO
              <br />
              01
            </h1>
          </div>
          <div className="manga-globo" aria-hidden="true">
            ¿Listo para escuchar?
          </div>
          <span className="manga-sello" aria-hidden="true">
            開
          </span>
        </section>
        <section className="manga-panel">
          <p className="manga-kicker">CRÓNICA DE TU BIBLIOTECA</p>
          <h2>{trackCount} pistas en este número</h2>
          <p className="manga-copy">
            Cada canción es una viñeta, cada álbum un capítulo. Pase la página y continúe leyendo su
            colección.
          </p>
          <div className="manga-acciones">
            <button type="button" onClick={() => onNavigate('library')}>
              Abrir biblioteca <ArrowRight className="w-4 h-4" />
            </button>
            <button type="button" onClick={() => onNavigate('search')}>
              <Search className="w-4 h-4" /> Buscar música
            </button>
          </div>
          <div className="manga-indice">
            {capitulos.map((capitulo) => (
              <button key={capitulo.id} type="button" onClick={() => onNavigate(capitulo.id)}>
                <span>{capitulo.numero}</span>
                {capitulo.label}
              </button>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (theme === 'kawaii') {
    const destacada = tracks[0];
    const estados = {
      idle: ['(◕‿◕)', 'ESPERANDO · PULSA A / B / C'],
      happy: ['(◕‿◕)', 'FELIZ · SONANDO'],
      sleep: ['(‑‿‑ )', 'SUEÑO · PAUSA'],
      love: ['(♥‿♥)', 'ENAMORADO · FAVORITO'],
    };
    return (
      <div className="tama-home">
        <div className="tama-copia">
          <span className="tama-kicker">◕ · MÚSICA CON VIDA</span>
          <h1>Tu música tiene vida.</h1>
          <p>
            Un reproductor-tamagotchi: cada pista es una criatura. Pulsa los botones para cambiar su
            ánimo y elige una canción para verla en pantalla.
          </p>
          <div className="tama-botones">
            <button type="button" onClick={() => setAnimoKawaii('happy')} aria-label="Poner feliz">
              A
            </button>
            <button
              type="button"
              onClick={() => setAnimoKawaii('sleep')}
              aria-label="Poner a dormir"
            >
              B
            </button>
            <button
              type="button"
              onClick={() => setAnimoKawaii('love')}
              aria-label="Poner enamorado"
            >
              C
            </button>
          </div>
          <div className="tama-acciones">
            <button type="button" className="is-primary" onClick={() => onNavigate('library')}>
              Abrir biblioteca <ArrowRight className="w-4 h-4" />
            </button>
            <button type="button" onClick={() => onNavigate('search')}>
              <Search className="w-4 h-4" /> Buscar música
            </button>
          </div>
        </div>
        <div className="tama-dispositivo">
          <div className="tama-lcd">
            <span className="tama-cara">{estados[animoKawaii][0]}</span>
            <small>
              {animoKawaii === 'idle' && destacada
                ? `LISTA PARA ${destacada.title}`
                : estados[animoKawaii][1]}
            </small>
          </div>
          <div className="tama-pie">SAKURA PET · {trackCount} CRIATURAS</div>
        </div>
      </div>
    );
  }

  if (theme === 'arcade') {
    const destacada = tracks[0];
    return (
      <div className="arcade-home">
        <div className="arcade-marquesina">
          <span>★ HANAMI BEATS ★ FLOR DE PÉTALOS ★ SAKURA RUSH ★ 1UP ★</span>
        </div>
        <div className="arcade-cuerpo">
          <div className="arcade-copia">
            <span className="arcade-kicker">1UP · INSERT COIN · 2026</span>
            <h1>
              LA MÚSICA ES UN <em>JUEGO</em>
            </h1>
            <p>Seis pistas, seis cartuchos. Pulsa el botón, elige un cartucho y sube de nivel.</p>
            <div className="arcade-acciones">
              <button type="button" onClick={() => onNavigate('library')}>
                Explorar cartuchos <ArrowRight className="w-4 h-4" />
              </button>
              <button type="button" onClick={() => onNavigate('search')}>
                <Search className="w-4 h-4" /> Buscar música
              </button>
            </div>
            {destacada && (
              <button
                type="button"
                className="arcade-destacada"
                onClick={() => onNavigate('library')}
              >
                <span className="arcade-destacada-cover">
                  {destacada.cover_url ? (
                    <img src={getCoverSrc(destacada.cover_url)} alt="" />
                  ) : (
                    <span aria-hidden="true">★</span>
                  )}
                </span>
                <span className="arcade-destacada-texto">
                  <small>MEJOR PUNTUACIÓN</small>
                  <strong>{destacada.title}</strong>
                  <em>{destacada.artist}</em>
                </span>
              </button>
            )}
          </div>
          <div className="arcade-maquina">
            <svg viewBox="0 0 320 420" role="presentation" aria-hidden="true">
              <rect
                x="26"
                y="14"
                width="268"
                height="62"
                rx="10"
                fill="#ff3d9a"
                stroke="#4de8ff"
                strokeWidth="5"
              />
              <text
                x="160"
                y="55"
                textAnchor="middle"
                fill="#fff4fa"
                fontFamily="Fraunces Variable, serif"
                fontSize="26"
                fontWeight="900"
              >
                SAKURA
              </text>
              <path
                d="M40 76 H280 L268 132 H52 Z"
                fill="#3d2259"
                stroke="#d6ff5c"
                strokeWidth="4"
              />
              <rect
                x="58"
                y="140"
                width="204"
                height="150"
                rx="12"
                fill="#120a20"
                stroke="#4de8ff"
                strokeWidth="5"
              />
              <rect x="72" y="154" width="176" height="122" rx="8" fill="#1d1b2a" />
              <path d="M80 162 H240 V224 H80 Z" fill="#2a1840" opacity=".6" />
              <text
                x="160"
                y="192"
                textAnchor="middle"
                fill="#4de8ff"
                fontFamily="monospace"
                fontSize="13"
              >
                1UP 002400
              </text>
              <text
                x="160"
                y="226"
                textAnchor="middle"
                fill="#d6ff5c"
                fontFamily="monospace"
                fontSize="12"
              >
                INSERT COIN
              </text>
              <text
                x="160"
                y="256"
                textAnchor="middle"
                fill="#ff3d9a"
                fontFamily="monospace"
                fontSize="10"
              >
                ★ ★ ★
              </text>
              <path
                d="M52 292 H268 L292 378 H28 Z"
                fill="#3d2259"
                stroke="#ff3d9a"
                strokeWidth="5"
              />
              <ellipse
                cx="96"
                cy="330"
                rx="30"
                ry="14"
                fill="#1b0f2b"
                stroke="#4de8ff"
                strokeWidth="3"
              />
              <rect x="93" y="288" width="7" height="34" rx="3" fill="#d6ff5c" />
              <circle cx="96" cy="286" r="13" fill="#ff3d9a" stroke="#fff4fa" strokeWidth="3" />
              <circle cx="216" cy="324" r="12" fill="#4de8ff" stroke="#fff4fa" strokeWidth="3" />
              <circle cx="246" cy="340" r="12" fill="#ff3d9a" stroke="#fff4fa" strokeWidth="3" />
              <rect
                x="40"
                y="378"
                width="240"
                height="26"
                rx="6"
                fill="#1b0f2b"
                stroke="#d6ff5c"
                strokeWidth="3"
              />
              <text
                x="160"
                y="396"
                textAnchor="middle"
                fill="#d6ff5c"
                fontFamily="monospace"
                fontSize="11"
              >
                PLAYER 1 · READY
              </text>
            </svg>
            <button
              type="button"
              className={`arcade-boton ${jugandoArcade ? 'is-on' : ''}`}
              onClick={() => setJugandoArcade((v) => !v)}
              aria-label={
                jugandoArcade ? 'Pausar máquina arcade' : 'Pulsar play en la máquina arcade'
              }
            >
              {jugandoArcade ? 'PAUSA ⏸' : 'PLAY ▶'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (theme === 'zine') {
    const destacada = tracks[0];
    return (
      <div className="zine-home">
        <div className="zine-cab">
          <span>さくら ZINE · EDICIÓN 01</span>
          <b>VIÑETAS SONORAS</b>
        </div>
        <div className="zine-cinta">
          <span>★★ HANAMI BEATS ★ MÚSICA DE BOLSILLO ★ SAKURA RUSH ★ RECORTE Nº 01 ★★</span>
        </div>
        <div className="zine-cuerpo">
          <div className="zine-copia">
            <h1>
              ¡MÚSICA <mark>BOMBA!</mark>
            </h1>
            <p>
              Una zine de bolsillo: recortes duros, tipografía gigante y colores que no piden
              permiso. Cada pista es una viñeta.
            </p>
            <button type="button" onClick={() => onNavigate('library')}>
              Ver las viñetas <ArrowRight className="w-4 h-4" />
            </button>
            {destacada && (
              <button
                type="button"
                className="zine-destacada"
                onClick={() => onNavigate('library')}
              >
                <span className="zine-destacada-cover">
                  {destacada.cover_url ? (
                    <img src={getCoverSrc(destacada.cover_url)} alt="" />
                  ) : (
                    <span aria-hidden="true">桜</span>
                  )}
                </span>
                <span className="zine-destacada-texto">
                  <small>RECORTE DE PORTADA</small>
                  <strong>{destacada.title}</strong>
                  <em>{destacada.artist}</em>
                </span>
              </button>
            )}
          </div>
          <div className="zine-arte" aria-hidden="true">
            <svg viewBox="0 0 420 420" role="presentation">
              <rect
                x="20"
                y="18"
                width="380"
                height="384"
                fill="#fffdf8"
                stroke="#14100f"
                strokeWidth="6"
              />
              <circle cx="250" cy="180" r="108" fill="#ff2e88" stroke="#14100f" strokeWidth="7" />
              <path
                d="M42 92 L150 60 L162 148 L54 178 Z"
                fill="#ffe14d"
                stroke="#14100f"
                strokeWidth="6"
              />
              <path
                d="M270 280 L392 248 L400 336 L278 364 Z"
                fill="#7be8b5"
                stroke="#14100f"
                strokeWidth="6"
              />
              <path
                d="M74 268 L182 250 L196 336 L88 354 Z"
                fill="#2e5bff"
                stroke="#14100f"
                strokeWidth="6"
              />
              <g stroke="#14100f" strokeWidth="5" fill="none">
                <circle cx="106" cy="120" r="22" />
                <path d="M96 120 h20 M106 110 v20" />
                <path
                  d="M330 108 l8 18 20 2 -15 13 4 20 -17 -10 -17 10 4 -20 -15 -13 20 -2 Z"
                  fill="#ffe14d"
                />
              </g>
              <text
                x="250"
                y="212"
                textAnchor="middle"
                fill="#fffdf8"
                fontFamily="Fraunces Variable, serif"
                fontSize="96"
                fontWeight="900"
              >
                桜
              </text>
              <rect
                x="126"
                y="26"
                width="90"
                height="26"
                fill="#14100f"
                opacity=".82"
                transform="rotate(-4 126 26)"
              />
              <rect
                x="300"
                y="362"
                width="90"
                height="26"
                fill="#14100f"
                opacity=".82"
                transform="rotate(-4 300 362)"
              />
              <text
                x="40"
                y="392"
                fill="#14100f"
                fontFamily="monospace"
                fontSize="12"
                fontWeight="700"
              >
                CORTAR · PEGAR · SONAR
              </text>
            </svg>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="byobu-home">
      <aside
        className={`byobu-home-panel ${fondo ? 'tiene-imagen' : ''}`}
        style={
          fondo
            ? {
                backgroundImage: `linear-gradient(180deg, rgba(10,8,7,.35), rgba(10,8,7,.93)), ${cssUrl(fondo)}`,
              }
            : undefined
        }
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="byobu-home-input"
          onChange={elegirImagen}
          aria-label="Elegir imagen de portada"
        />
        <button
          type="button"
          className="byobu-home-sello"
          onClick={() => inputRef.current?.click()}
          aria-label="Cambiar imagen del inicio"
          title="Cambiar imagen"
        >
          桜
        </button>
        {fondo && (
          <button
            type="button"
            className="byobu-home-quitar"
            onClick={quitarImagen}
            aria-label="Quitar imagen"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
        <button
          type="button"
          className="byobu-home-cambiar"
          onClick={() => inputRef.current?.click()}
        >
          <ImagePlus className="w-3.5 h-3.5" /> Cambiar imagen
        </button>
        {portadas.length > 0 && (
          <div className="byobu-home-portadas">
            <span>Portadas de su biblioteca</span>
            <div>
              {portadas.map((track) => (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => usarPortada(getCoverSrc(track.cover_url))}
                  title={`Usar portada de ${track.title}`}
                  aria-label={`Usar portada de ${track.title}`}
                >
                  <img src={getCoverSrc(track.cover_url)} alt="" />
                </button>
              ))}
            </div>
          </div>
        )}
        <span className="byobu-home-kanji" aria-hidden="true">
          蔵
        </span>
        <div className="byobu-home-panel-copy">
          <strong>Sakura</strong>
          <small>Estudio de tinta</small>
        </div>
        <div className="byobu-home-stat">
          <strong>{trackCount}</strong>
          <span>PIEZAS EN LA COLECCIÓN</span>
        </div>
        {error && (
          <p className="byobu-home-error" role="alert">
            {error}
          </p>
        )}
      </aside>
      <section className="byobu-home-content">
        <p className="byobu-home-kicker">蔵 · Inicio</p>
        <h1>Bienvenido a la tinta</h1>
        <p className="byobu-home-copy">
          Dos paneles, uno de tinta y otro de contenido. Su música, dispuesta como un byōbu.
        </p>
        <div className="byobu-home-actions">
          <button type="button" onClick={() => onNavigate('library')}>
            Abrir biblioteca <ArrowRight className="w-4 h-4" />
          </button>
          <button type="button" onClick={() => onNavigate('search')}>
            <Search className="w-4 h-4" /> Buscar música
          </button>
        </div>
        <div className="byobu-home-links">
          <button type="button" onClick={() => onNavigate('queue')}>
            <DownloadCloud className="w-4 h-4" /> Descargas
          </button>
          <button type="button" onClick={() => onNavigate('settings')}>
            <Settings className="w-4 h-4" /> Ajustes
          </button>
        </div>
      </section>
    </div>
  );
}
