// Utilidades puras para no repintar ni guardar la cola en cada línea de progreso.

import type { DownloadItem, DownloadProgressEvent } from '../types';
import { esEstadoTerminal } from './estados-descarga';

/** Un estado ya cerrado no debe seguir recibiendo eventos de progreso. */
export const esTerminal = esEstadoTerminal;

/**
 * Firma de lo que realmente se persiste. `progress`, `speed`, `eta` y `size`
 * cambian muchas veces por segundo pero no van al archivo: meterlos en la
 * firma provocaría una escritura en disco por evento.
 */
export function firmaDeDescargas(items: DownloadItem[]): string {
  return items
    .map((item) =>
      [
        item.id,
        item.status,
        item.url,
        item.format,
        item.outputDir ?? '',
        item.title,
        item.artist,
        item.createdAt,
        item.filePath ?? '',
      ].join('\u0001'),
    )
    .join('\u0002');
}

/** Sólo avisamos al React de lo que el usuario puede llegar a ver. */
export function cambioVisible(
  item: DownloadItem | undefined,
  evento: DownloadProgressEvent,
): boolean {
  if (!item) return true;
  return (
    item.status !== evento.status ||
    Math.round(item.progress) !== Math.round(evento.progress) ||
    (evento.file_path ?? null) !== (item.filePath ?? null)
  );
}

export function aplicarEvento(item: DownloadItem, evento: DownloadProgressEvent): DownloadItem {
  return {
    ...item,
    progress: evento.progress,
    speed: evento.speed,
    eta: evento.eta,
    status: evento.status,
    ...(evento.file_path ? { filePath: evento.file_path } : {}),
  };
}
