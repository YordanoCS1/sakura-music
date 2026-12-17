import type { ComponentType } from 'react';
import type { ThemeMode } from '../../types';
import type { CuerpoQueueProps } from './compartido';
import QueueArcade from './QueueArcade';
import QueueDragon from './QueueDragon';
import QueueHerbario from './QueueHerbario';
import QueueKawaii from './QueueKawaii';
import QueueObservatorio from './QueueObservatorio';
import QueueTanabata from './QueueTanabata';
import QueueZine from './QueueZine';

/** Cada tema dibuja su cola con su propio vocabulario, no con la misma fila. */
export const CUERPOS: Record<ThemeMode, ComponentType<CuerpoQueueProps>> = {
  kawaii: QueueKawaii,
  arcade: QueueArcade,
  zine: QueueZine,
  herbario: QueueHerbario,
  dragon: QueueDragon,
  observatorio: QueueObservatorio,
  kissaten: QueueObservatorio,
  walkman: QueueArcade,
  tanabata: QueueTanabata,
};

export const TEXTOS: Record<
  ThemeMode,
  { glifo: string; etiqueta: string; titulo: string; nota: string }
> = {
  kawaii: {
    glifo: '♡',
    etiqueta: 'CUIDADOS · MOTOR RUST',
    titulo: 'Cuidá tus descargas',
    nota: 'Cada canción crece en su cápsula hasta que está lista.',
  },
  arcade: {
    glifo: '★',
    etiqueta: 'INSERT COIN · MOTOR RUST',
    titulo: 'Cola de créditos',
    nota: 'Las pistas entran en juego de una en una. yt-dlp + ffmpeg.',
  },
  zine: {
    glifo: '✦',
    etiqueta: 'RECORTES · MOTOR RUST',
    titulo: 'Recortes en cola',
    nota: 'Pegá canciones al tablero y esperá su turno.',
  },
  herbario: {
    glifo: '❧',
    etiqueta: 'SECADO · MOTOR RUST',
    titulo: 'Cajón de secado',
    nota: 'Las pistas se secan antes de entrar en la biblioteca.',
  },
  dragon: {
    glifo: '龍',
    etiqueta: 'VIGA · MOTOR RUST',
    titulo: 'Viga de rollos',
    nota: 'Cada pista baja de la tinta a su archivo.',
  },
  observatorio: {
    glifo: '☼',
    etiqueta: 'ÓRBITAS · MOTOR RUST',
    titulo: 'Cartas en órbita',
    nota: 'Seguimiento de señales con yt-dlp + ffmpeg.',
  },
  kissaten: {
    glifo: '◉',
    etiqueta: 'DISQUERA · MOTOR RUST',
    titulo: 'Discos en espera',
    nota: 'Cada pista se prensa antes de pasar al plato.',
  },
  walkman: {
    glifo: '▶',
    etiqueta: 'GRABACIÓN · MOTOR RUST',
    titulo: 'Pistas en cinta',
    nota: 'Las canciones se graban en el casete en orden.',
  },
  tanabata: {
    glifo: '星',
    etiqueta: 'DESEOS · MOTOR RUST',
    titulo: 'Deseos en la cuerda',
    nota: 'Cada pista sube por el hilo con yt-dlp + ffmpeg antes de colgarse.',
  },
};
