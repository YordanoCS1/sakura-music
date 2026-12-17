import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import type { HomeSkinProps } from '../../contrato';

export default function KawaiiHome({ trackCount, tracks, getCoverSrc, onNavigate }: HomeSkinProps) {
  const [animoKawaii, setAnimoKawaii] = useState<'idle' | 'happy' | 'sleep' | 'love'>('idle');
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
          <button
            type="button"
            className={animoKawaii === 'happy' ? 'is-active' : ''}
            onClick={() => setAnimoKawaii('happy')}
            aria-label="Poner feliz"
          >
            A
          </button>
          <button
            type="button"
            className={animoKawaii === 'sleep' ? 'is-active' : ''}
            onClick={() => setAnimoKawaii('sleep')}
            aria-label="Poner a dormir"
          >
            B
          </button>
          <button
            type="button"
            className={animoKawaii === 'love' ? 'is-active' : ''}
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
        <span className="tama-aro" aria-hidden="true" />
        <div className="tama-lcd">
          <div className="tama-hud" aria-hidden="true">
            <span>♥ LVL {Math.max(1, trackCount)}</span>
            <span>{destacada?.format ?? 'HI-FI'}</span>
          </div>
          {destacada?.cover_url && (
            <div className="tama-portada">
              <img src={getCoverSrc(destacada.cover_url)} alt="" />
            </div>
          )}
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
