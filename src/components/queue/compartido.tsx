import { ArrowDown, ArrowUp, RotateCcw, X } from 'lucide-react';
import type { DownloadItem } from '../../types';
import {
  esCancelado,
  esCompletado,
  esError,
  etiquetaEstado as textoEstado,
  motivo,
} from '../../lib/estados-descarga';

export interface CuerpoQueueProps {
  items: DownloadItem[];
  resaltado: string | null;
  registrarFila: (id: string, elemento: HTMLLIElement | null) => void;
  onCancel: (id: string) => void;
  onRetry: (item: DownloadItem) => void;
  onMove: (id: string, delta: number) => void;
}

/** Estado de una fila, para que cada tema lo nombre a su manera. */
export function claseFila(item: DownloadItem, resaltado: string | null): string {
  const clases = ['cq-fila'];
  if (esCompletado(item)) clases.push('is-done');
  if (esError(item)) clases.push('is-error');
  if (esCancelado(item)) clases.push('is-cancelada');
  if (resaltado === item.id) clases.push('is-resaltada');
  return clases.join(' ');
}

export function porcentaje(item: DownloadItem): number {
  return Math.min(100, Math.max(0, item.progress));
}

/** Estado legible: si falló, dice por qué en vez de un «Con error» genérico. */
export function estadoCorto(item: DownloadItem): string {
  return textoEstado(item);
}

/** El motivo completo, para el tooltip cuando el texto no cabe en la fila. */
export function motivoDe(item: DownloadItem): string {
  return motivo(item);
}

export function miniatura(item: DownloadItem) {
  return item.thumbnail ? <img src={item.thumbnail} alt="" loading="lazy" /> : <span>♪</span>;
}

export function AccionesFila({
  item,
  onCancel,
  onRetry,
  onMove,
}: Pick<CuerpoQueueProps, 'onCancel' | 'onRetry' | 'onMove'> & { item: DownloadItem }) {
  const done = esCompletado(item);
  const error = esError(item);
  const cancelled = esCancelado(item);
  return (
    <div className="cq-acciones">
      <button type="button" onClick={() => onMove(item.id, -1)} aria-label="Subir prioridad">
        <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
      <button type="button" onClick={() => onMove(item.id, 1)} aria-label="Bajar prioridad">
        <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
      {error && (
        <button type="button" onClick={() => onRetry(item)} aria-label="Reintentar">
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      )}
      {!done && !cancelled && (
        <button type="button" onClick={() => onCancel(item.id)} aria-label="Cancelar descarga">
          <X className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
