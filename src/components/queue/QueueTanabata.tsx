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

/** Cola de Tanabata: deseos colgados de hilos con el progreso en la portada. */
export default function QueueTanabata({
  items,
  resaltado,
  registrarFila,
  ...acciones
}: CuerpoQueueProps) {
  return (
    <ol className="cq-lista cq-tanabata">
      {items.map((item, indice) => (
        <li
          key={item.id}
          ref={(elemento) => registrarFila(item.id, elemento)}
          className={claseFila(item, resaltado)}
          data-download-id={item.id}
        >
          <span className="cq-hilo" aria-hidden="true" />
          <span className="cq-sello" aria-hidden="true">
            {indice % 2 === 0 ? '星' : '願'}
          </span>
          <div
            className="cq-portada-deseo"
            style={{ '--progreso': `${porcentaje(item)}%` } as CSSProperties}
          >
            {miniatura(item)}
          </div>
          <div className="cq-datos">
            <strong>{item.title}</strong>
            <small>
              {item.artist} · {item.format}
            </small>
            <span className="cq-deseo" title={motivoDe(item)}>
              {estadoCorto(item)}
              {item.speed && item.speed !== '--' ? ` · ${item.speed}` : ''}
            </span>
          </div>
          <AccionesFila item={item} {...acciones} />
        </li>
      ))}
    </ol>
  );
}
