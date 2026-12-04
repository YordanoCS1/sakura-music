import { esCancelado, esCompletado, esError } from '../../lib/estados-descarga';
import {
  AccionesFila,
  claseFila,
  miniatura,
  motivoDe,
  porcentaje,
  type CuerpoQueueProps,
} from './compartido';

/** Cola de Herbario: pliegos en el cajón de secado, con su sello de tinta. */
export default function QueueHerbario({
  items,
  resaltado,
  registrarFila,
  ...acciones
}: CuerpoQueueProps) {
  return (
    <ol className="cq-lista cq-herbario">
      {items.map((item, indice) => (
        <li
          key={item.id}
          ref={(elemento) => registrarFila(item.id, elemento)}
          className={claseFila(item, resaltado)}
          data-download-id={item.id}
        >
          <span className="cq-codigo">D-{String(indice + 1).padStart(3, '0')}</span>
          <div className="cq-pliego">
            <span className="cq-mini">{miniatura(item)}</span>
            <div className="cq-datos">
              <strong>{item.title}</strong>
              <small>
                {item.artist} · {item.format}
              </small>
            </div>
            <svg className="cq-tallo" viewBox="0 0 60 46" aria-hidden="true">
              <path
                d="M6 40c14-6 22-18 28-34"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M22 26c-8-2-12-8-12-14 8 1 13 6 12 14Zm12-14c7-3 12-8 13-14-8 1-14 6-13 14Z"
                fill="currentColor"
                opacity="0.5"
              />
            </svg>
          </div>
          <div className="cq-tinta" aria-hidden="true">
            <i style={{ width: `${porcentaje(item)}%` }} />
          </div>
          <span className={`cq-sello${esError(item) ? ' is-largo' : ''}`} title={motivoDe(item)}>
            {esCompletado(item)
              ? 'LISTO'
              : esError(item)
                ? motivoDe(item)
                : esCancelado(item)
                  ? 'ARCHIVADO'
                  : 'SECANDO'}
          </span>
          <AccionesFila item={item} {...acciones} />
        </li>
      ))}
    </ol>
  );
}
