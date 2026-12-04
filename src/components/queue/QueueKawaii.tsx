import { esCompletado, esError } from '../../lib/estados-descarga';
import {
  AccionesFila,
  claseFila,
  estadoCorto,
  miniatura,
  motivoDe,
  porcentaje,
  type CuerpoQueueProps,
} from './compartido';

/** Cola de Kawaii: cápsulas con carita y una pantalla LCD de cuidados. */
export default function QueueKawaii({
  items,
  resaltado,
  registrarFila,
  ...acciones
}: CuerpoQueueProps) {
  return (
    <ol className="cq-lista cq-kawaii">
      {items.map((item, indice) => (
        <li
          key={item.id}
          ref={(elemento) => registrarFila(item.id, elemento)}
          className={claseFila(item, resaltado)}
          data-download-id={item.id}
        >
          <span className="cq-cara" aria-hidden="true">
            {esCompletado(item) ? '‿' : esError(item) ? '×' : '◕'}
          </span>
          <div className="cq-capsula">
            <div className="cq-cabecera">
              <span className="cq-mini">{miniatura(item)}</span>
              <div className="cq-datos">
                <strong>{item.title}</strong>
                <small>
                  {item.artist} · {item.format}
                </small>
              </div>
              <span className="cq-num">{String(indice + 1).padStart(2, '0')}</span>
            </div>
            <div className="cq-lcd">
              <i style={{ width: `${porcentaje(item)}%` }} />
              <span title={motivoDe(item)}>
                {porcentaje(item).toFixed(0)}% · {estadoCorto(item)}
                {item.speed && item.speed !== '--' ? ` · ${item.speed}` : ''}
              </span>
            </div>
          </div>
          <AccionesFila item={item} {...acciones} />
        </li>
      ))}
    </ol>
  );
}
