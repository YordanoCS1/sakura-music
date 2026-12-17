import { ArrowRight } from 'lucide-react';
import type { HomeSkinProps } from '../../contrato';

export default function ZineHome({ trackCount, tracks, getCoverSrc, onNavigate }: HomeSkinProps) {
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
            Una zine de bolsillo: recortes duros, tipografía gigante y colores que no piden permiso.
            Cada pista es una viñeta.
          </p>
          <button type="button" onClick={() => onNavigate('library')}>
            Ver las viñetas <ArrowRight className="w-4 h-4" />
          </button>
          {destacada && (
            <button type="button" className="zine-destacada" onClick={() => onNavigate('library')}>
              <span className="zine-destacada-cover">
                {destacada.cover_url ? (
                  <img src={getCoverSrc(destacada.cover_url)} alt="" />
                ) : (
                  <span aria-hidden="true">桜</span>
                )}
              </span>
              <span className="zine-destacada-texto">
                <small>RECORTE DE PORTADA · Nº 01</small>
                <strong>{destacada.title}</strong>
                <em>{destacada.artist}</em>
                <span className="zine-destacada-sello">
                  {destacada.format || 'FLAC'} · {destacada.duration_str || '3:20'}
                </span>
              </span>
              <span className="zine-destacada-cta" aria-hidden="true">
                SONAR →
              </span>
            </button>
          )}
        </div>
        <div className="zine-arte" aria-hidden="true">
          <svg viewBox="0 0 420 420" role="presentation">
            <defs>
              <pattern id="zine-halftone" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="1.4" fill="#14100f" opacity="0.14" />
              </pattern>
            </defs>
            <rect
              x="20"
              y="18"
              width="380"
              height="384"
              fill="#fffdf8"
              stroke="#14100f"
              strokeWidth="6"
            />
            <rect x="24" y="22" width="372" height="376" fill="url(#zine-halftone)" />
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
            <text
              x="130"
              y="296"
              textAnchor="middle"
              fill="#fffdf8"
              fontFamily="monospace"
              fontSize="13"
              fontWeight="900"
              transform="rotate(-9 130 296)"
            >
              {trackCount} PISTAS
            </text>
            <text
              x="336"
              y="314"
              textAnchor="middle"
              fill="#14100f"
              fontFamily="monospace"
              fontSize="12"
              fontWeight="900"
              transform="rotate(-11 336 314)"
            >
              SIDE A
            </text>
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
            <path
              d="M36 44 H384"
              stroke="#14100f"
              strokeWidth="2"
              strokeDasharray="6 6"
              opacity="0.35"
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
