// Clasificación de estados de la cola en un solo sitio.
//
// El motor Rust manda los fracasos como texto traducido («Sin conexión a
// internet.», «El video es privado…»), no siempre con la palabra «error».
// Confiar en `status.includes('error')` dejaba esas filas marcadas como activas
// para siempre y la interfaz no contaba qué había pasado.

import type { DownloadItem } from '../types';

const ESTADOS_CONOCIDOS = new Set([
  'en cola',
  'descargando',
  'convirtiendo audio',
  'interrumpida',
  'cancelado',
  'completado',
  'conectando...',
]);

export function esCompletadoEstado(estado: string): boolean {
  return estado.trim().toLowerCase().startsWith('completado');
}

export function esEstadoError(estado: string): boolean {
  const texto = estado.trim().toLowerCase();
  if (!texto || texto.startsWith('error')) return texto.startsWith('error');
  if (esCompletadoEstado(texto) || texto === 'cancelado') return false;
  if (texto.startsWith('reintentando') || texto.startsWith('probando otro formato')) return false;
  return !ESTADOS_CONOCIDOS.has(texto);
}

export function esCompletado(item: DownloadItem): boolean {
  return esCompletadoEstado(item.status);
}

export function esCanceladoEstado(estado: string): boolean {
  return estado.trim().toLowerCase() === 'cancelado';
}

export function esCancelado(item: DownloadItem): boolean {
  return esCanceladoEstado(item.status);
}

export function esError(item: DownloadItem): boolean {
  return esEstadoError(item.status);
}

export function esActiva(item: DownloadItem): boolean {
  return !esCompletado(item) && !esCancelado(item) && !esError(item);
}

export function esEstadoTerminal(estado: string): boolean {
  return esCompletadoEstado(estado) || esCanceladoEstado(estado) || esEstadoError(estado);
}

/** El motivo legible, sin el prefijo IPC. */
export function motivo(item: DownloadItem): string {
  return item.status.replace(/^error:\s*/i, '').trim();
}

/** Texto corto para la fila: dice qué pasa, no sólo «Con error». */
export function etiquetaEstado(item: DownloadItem): string {
  if (esCompletado(item)) return 'Terminada';
  if (esCancelado(item)) return 'Cancelada';
  if (esError(item)) return motivo(item);
  const nombres: Record<string, string> = {
    'en cola': 'Esperando turno',
    descargando: 'Descargando',
    'convirtiendo audio': 'Convirtiendo audio',
    interrumpida: 'Interrumpida · se reanuda al abrir',
  };
  return nombres[item.status.trim().toLowerCase()] ?? item.status;
}
