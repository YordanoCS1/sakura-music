/** Sonidos de interfaz generados con WebAudio, uno por identidad de tema. */

type Tipo = 'open' | 'click' | 'confirm' | 'error';

type Voz = { frecuencia: number; tipo: OscillatorType; duracion: number; deslize?: number };

const VOCES: Record<string, Record<Tipo, Voz>> = {
  kawaii: {
    open: { frecuencia: 988, tipo: 'sine', duracion: 0.09, deslize: 1.25 },
    click: { frecuencia: 1319, tipo: 'sine', duracion: 0.05 },
    confirm: { frecuencia: 1568, tipo: 'sine', duracion: 0.1, deslize: 1.2 },
    error: { frecuencia: 330, tipo: 'triangle', duracion: 0.12 },
  },
  arcade: {
    open: { frecuencia: 523, tipo: 'square', duracion: 0.07 },
    click: { frecuencia: 880, tipo: 'square', duracion: 0.03 },
    confirm: { frecuencia: 1047, tipo: 'square', duracion: 0.09 },
    error: { frecuencia: 165, tipo: 'sawtooth', duracion: 0.12 },
  },
  zine: {
    open: { frecuencia: 392, tipo: 'triangle', duracion: 0.11 },
    click: { frecuencia: 587, tipo: 'triangle', duracion: 0.05 },
    confirm: { frecuencia: 784, tipo: 'triangle', duracion: 0.12 },
    error: { frecuencia: 196, tipo: 'sawtooth', duracion: 0.13 },
  },
};

let contexto: AudioContext | null = null;

function obtenerContexto(): AudioContext | null {
  try {
    const Ctx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    contexto ??= new Ctx();
    if (contexto.state === 'suspended') void contexto.resume();
    return contexto;
  } catch {
    return null;
  }
}

export function sonidoUI(tema: string, tipo: Tipo): void {
  const ctx = obtenerContexto();
  if (!ctx) return;
  const voz = VOCES[tema]?.[tipo] ?? VOCES.kawaii[tipo];
  const oscilador = ctx.createOscillator();
  const volumen = ctx.createGain();
  oscilador.type = voz.tipo;
  oscilador.frequency.setValueAtTime(voz.frecuencia, ctx.currentTime);
  if (voz.deslize) {
    oscilador.frequency.exponentialRampToValueAtTime(
      voz.frecuencia * voz.deslize,
      ctx.currentTime + voz.duracion,
    );
  }
  volumen.gain.setValueAtTime(0.0001, ctx.currentTime);
  volumen.gain.exponentialRampToValueAtTime(
    tipo === 'click' ? 0.025 : 0.045,
    ctx.currentTime + 0.008,
  );
  volumen.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + voz.duracion);
  oscilador.connect(volumen).connect(ctx.destination);
  oscilador.start();
  oscilador.stop(ctx.currentTime + voz.duracion + 0.01);
}
