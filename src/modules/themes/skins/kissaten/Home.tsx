import { useState } from 'react';
import { ArrowRight, Disc3, Search } from 'lucide-react';
import type { HomeSkinProps } from '../../contrato';

/** Home de Kissaten Vinilo: sala de escucha moderna con selección de LPs y tocadiscos flotante. */
export default function KissatenHome({
  trackCount,
  tracks,
  getCoverSrc,
  onNavigate,
}: HomeSkinProps) {
  const [girando, setGirando] = useState(true);
  const [indiceActivo, setIndiceActivo] = useState(0);
  const seleccion = tracks.slice(0, 3);
  const actual = seleccion[indiceActivo] ?? tracks[0];

  return (
    <section className="kissaten-home" aria-labelledby="kissaten-titulo">
      <div className="kissaten-copia">
        <div className="kissaten-badge">
          <span className="kissaten-led" aria-hidden="true" />
          <span>TOKYO LISTENING BAR · 33⅓ RPM · {trackCount} LPs</span>
        </div>

        <h1 id="kissaten-titulo">
          El calor del <em>vinilo</em>.
        </h1>
        <p className="kissaten-intro">
          Madera oscura, válvulas encendidas y sonido analógico sin prisas. Elige un disco de la
          mesa para colocarlo en el plato.
        </p>

        <div className="kissaten-acciones">
          <button type="button" onClick={() => onNavigate('library')}>
            Abrir la disquera <ArrowRight className="w-4 h-4" />
          </button>
          <button type="button" onClick={() => onNavigate('search')}>
            <Search className="w-4 h-4" /> Buscar un disco
          </button>
        </div>

        {seleccion.length > 0 && (
          <div className="kissaten-mesa">
            <span className="kissaten-mesa-titulo">SELECCIÓN DE LA NOCHE</span>
            <div className="kissaten-mesa-lista">
              {seleccion.map((track, idx) => (
                <button
                  key={track.id}
                  type="button"
                  className={`kissaten-mini-lp ${idx === indiceActivo ? 'is-selected' : ''}`}
                  onClick={() => {
                    setIndiceActivo(idx);
                    setGirando(true);
                  }}
                >
                  <span className="kissaten-mini-cover">
                    {track.cover_url ? (
                      <img src={getCoverSrc(track.cover_url)} alt="" />
                    ) : (
                      <Disc3 className="w-4 h-4" />
                    )}
                  </span>
                  <span className="kissaten-mini-info">
                    <strong>{track.title}</strong>
                    <small>
                      {track.artist} · {track.format || 'FLAC'}
                    </small>
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="kissaten-deck">
        <div className="kissaten-plinto">
          <div className={`kissaten-plato ${girando ? 'is-spinning' : ''}`}>
            <div className="kissaten-vinilo">
              <div className="kissaten-surcos" aria-hidden="true" />
              <div className="kissaten-etiqueta">
                {actual?.cover_url ? (
                  <img src={getCoverSrc(actual.cover_url)} alt="" />
                ) : (
                  <Disc3 className="w-8 h-8" />
                )}
              </div>
              <span className="kissaten-eje" aria-hidden="true" />
            </div>
            <div className={`kissaten-brazo ${girando ? 'is-down' : ''}`} aria-hidden="true">
              <span className="kissaten-pivote" />
              <span className="kissaten-varilla" />
              <span className="kissaten-capsula" />
            </div>
          </div>
        </div>

        <div className="kissaten-controles">
          <div className="kissaten-vu" aria-hidden="true">
            <span>L</span>
            <div className="kissaten-vu-barra">
              <i />
            </div>
            <span>R</span>
            <div className="kissaten-vu-barra">
              <i />
            </div>
          </div>
          <div className="kissaten-pista-actual">
            <small>EN EL PLATO</small>
            <strong>{actual?.title ?? 'Sin disco'}</strong>
          </div>
          <button
            type="button"
            className={`kissaten-aguja-btn ${girando ? 'is-on' : ''}`}
            onClick={() => setGirando((v) => !v)}
          >
            {girando ? 'AGUJA ON' : 'AGUJA OFF'}
          </button>
        </div>
      </div>
    </section>
  );
}
