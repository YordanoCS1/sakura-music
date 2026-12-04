import type { CSSProperties } from 'react';
import {
  AccionesFila,
  claseFila,
  estadoCorto,
  miniatura,
  motivoDe,
  porcentaje,
  type CuerpoQueueProps,
} from './compartido';

/** Cola de Observatorio: cartas en órbita, con el progreso en torno a la portada. */
export default function QueueObservatorio({
  items,
  resaltado,
  registrarFila,
  ...acciones
}: CuerpoQueueProps) {
  return (
    <ol className="cq-lista cq-observatorio">
      {items.map((item, indice) => (
        <li
          key={item.id}
          ref={(elemento) => registrarFila(item.id, elemento)}
          className={claseFila(item, resaltado)}
          data-download-id={item.id}
        >
          <div
            className="cq-anillo"
            style={{ '--progreso': `${porcentaje(item)}%` } as CSSProperties}
          >
            <span className="cq-carta">{miniatura(item)}</span>
          </div>
          <div className="cq-datos">
            <strong>{item.title}</strong>
            <small>
              {item.artist} · {item.format}
            </small>
            <span className="cq-coords" title={motivoDe(item)}>
              {String.fromCharCode(945 + (indice % 24))} · {estadoCorto(item)}
              {item.speed && item.speed !== '--' ? ` · ${item.speed}` : ''}
            </span>
          </div>
          <AccionesFila item={item} {...acciones} />
        </li>
      ))}
    </ol>
  );
}
