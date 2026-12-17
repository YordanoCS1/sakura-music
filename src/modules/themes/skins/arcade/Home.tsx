import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import type { HomeSkinProps } from '../../contrato';

export default function ArcadeHome({ trackCount, tracks, getCoverSrc, onNavigate }: HomeSkinProps) {
  const [jugandoArcade, setJugandoArcade] = useState(false);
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
          <p>
            {trackCount} {trackCount === 1 ? 'pista' : 'pistas'},{' '}
            {trackCount === 1 ? 'un cartucho' : `${trackCount} cartuchos`}. Pulsa el botón, elige un
            cartucho y sube de nivel.
          </p>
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
                <small>MEJOR PUNTUACIÓN · #01</small>
                <strong>{destacada.title}</strong>
                <em>{destacada.artist}</em>
                <span className="arcade-destacada-meta">
                  <span>{destacada.format || 'FLAC'}</span>
                  <span>{destacada.duration_str || '3:20'}</span>
                </span>
              </span>
              <span className="arcade-destacada-cta" aria-hidden="true">
                PLAY ▶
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
            <path d="M40 76 H280 L268 132 H52 Z" fill="#3d2259" stroke="#d6ff5c" strokeWidth="4" />
            {/* Rejillas de altavoz */}
            <g stroke="#4de8ff" strokeWidth="2" opacity="0.6">
              <path d="M68 96 h28 M68 104 h28 M68 112 h28" />
              <path d="M224 96 h28 M224 104 h28 M224 112 h28" />
            </g>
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
            {/* Reflejo CRT */}
            <path d="M82 162 L134 162 L98 258 L82 258 Z" fill="#ffffff" opacity="0.05" />
            <text
              x="160"
              y="190"
              textAnchor="middle"
              fill="#4de8ff"
              fontFamily="monospace"
              fontSize="13"
            >
              {jugandoArcade ? 'STAGE 01 · GO!' : '1UP 002400'}
            </text>
            <text
              x="160"
              y="224"
              textAnchor="middle"
              fill="#d6ff5c"
              fontFamily="monospace"
              fontSize="12"
            >
              {jugandoArcade ? '♪ PLAYING ♪' : 'INSERT COIN'}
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
            <path d="M52 292 H268 L292 378 H28 Z" fill="#3d2259" stroke="#ff3d9a" strokeWidth="5" />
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
