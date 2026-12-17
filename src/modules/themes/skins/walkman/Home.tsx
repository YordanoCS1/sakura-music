import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import type { HomeSkinProps } from '../../contrato';

/** Home de Walkman 90s: estética neo-tech portátil con carcasa translúcida y modos de audio. */
export default function WalkmanHome({
  trackCount,
  tracks,
  getCoverSrc,
  onNavigate,
}: HomeSkinProps) {
  const [reproduciendo, setReproduciendo] = useState(true);
  const [megaBass, setMegaBass] = useState(true);
  const [dolby, setDolby] = useState(false);
  const primera = tracks[0];

  return (
    <section className="walkman-home" aria-labelledby="walkman-titulo">
      <div className="walkman-topbar" aria-hidden="true">
        <span>WM-94 // PORTABLE STEREO CASSETTE</span>
        <span>{String(trackCount).padStart(2, '0')} PISTAS · TYPE II CrO₂</span>
      </div>

      <div className="walkman-grid">
        <div className="walkman-reproductor">
          <div className="walkman-cuerpo">
            <span className="walkman-tornillo is-tl" aria-hidden="true" />
            <span className="walkman-tornillo is-tr" aria-hidden="true" />
            <span className="walkman-tornillo is-bl" aria-hidden="true" />
            <span className="walkman-tornillo is-br" aria-hidden="true" />

            <div className="walkman-marca">
              <span>SAKURA</span>
              <b>{megaBass ? 'MEGA BASS ON' : 'FLAT EQ'}</b>
            </div>

            <div className={`walkman-ventana ${reproduciendo ? 'is-playing' : ''}`}>
              <div className="walkman-casete">
                <div className="walkman-casete-etiqueta">
                  {primera?.cover_url && (
                    <img
                      src={getCoverSrc(primera.cover_url)}
                      alt=""
                      className="walkman-casete-cover"
                    />
                  )}
                  <div className="walkman-casete-texto">
                    <small>SIDE A · {primera?.format ?? 'HI-FI'}</small>
                    <strong>{primera?.title ?? 'SAKURA MIXTAPE'}</strong>
                    <span>{primera?.artist ?? 'Varios artistas'}</span>
                  </div>
                </div>

                <div className="walkman-carretes" aria-hidden="true">
                  <span className="walkman-carrete" />
                  <span className="walkman-cinta-puente" />
                  <span className="walkman-carrete" />
                </div>
              </div>
            </div>

            <div className="walkman-panel-inferior">
              <div className="walkman-lcd" aria-hidden="true">
                <span>{reproduciendo ? '▶ PLAY' : '■ STOP'}</span>
                <b>{dolby ? 'DOLBY B' : 'STEREO'}</b>
              </div>
              <div className="walkman-teclas">
                <button
                  type="button"
                  className={reproduciendo ? 'is-on' : ''}
                  onClick={() => setReproduciendo(true)}
                  aria-label="Reproducir cinta"
                >
                  ▶
                </button>
                <button
                  type="button"
                  className={!reproduciendo ? 'is-on' : ''}
                  onClick={() => setReproduciendo(false)}
                  aria-label="Detener cinta"
                >
                  ■
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="walkman-copia">
          <div className="walkman-modos">
            <button
              type="button"
              className={megaBass ? 'is-active' : ''}
              onClick={() => setMegaBass((v) => !v)}
            >
              MEGA BASS
            </button>
            <button
              type="button"
              className={dolby ? 'is-active' : ''}
              onClick={() => setDolby((v) => !v)}
            >
              DOLBY NR
            </button>
            <span className="walkman-chip">90 MIN</span>
          </div>

          <h1 id="walkman-titulo">
            Tu cinta de los <em>noventa</em>.
          </h1>
          <p className="walkman-intro">
            Plástico translúcido, cinta magnética y botones físicos con respuesta táctil. Cada
            carpeta de tu biblioteca funciona como un mixtape listo para llevar.
          </p>

          <div className="walkman-acciones">
            <button type="button" onClick={() => onNavigate('library')}>
              Abrir casetes <ArrowRight className="w-4 h-4" />
            </button>
            <button type="button" onClick={() => onNavigate('search')}>
              <Search className="w-4 h-4" /> Buscar cinta
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
