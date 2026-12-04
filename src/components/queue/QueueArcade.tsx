import { esCancelado, esCompletado, esError } from '../../lib/estados-descarga';
import {
  AccionesFila,
  claseFila,
  miniatura,
  motivoDe,
  porcentaje,
  type CuerpoQueueProps,
} from './compartido';

const SEGMENTOS = 12;

/** Cola de Arcade: cartuchos con barra de créditos a segmentos. */
export default function QueueArcade({
  items,
  resaltado,
  registrarFila,
  ...acciones
}: CuerpoQueueProps) {
  return (
    <ol className="cq-lista cq-arcade">
      {items.map((item, indice) => {
        const llenos = Math.round((porcentaje(item) / 100) * SEGMENTOS);
        const cartel = esCompletado(item)
          ? '¡LISTO!'
          : esError(item)
            ? motivoDe(item)
            : esCancelado(item)
              ? 'RETIRADA'
              : item.status === 'en cola'
                ? 'EN COLA'
                : item.status === 'interrumpida'
                  ? 'EN PAUSA'
                  : item.status === 'convirtiendo audio'
                    ? 'CONVIRTIENDO'
                    : 'EN JUEGO';
        return (
          <li
            key={item.id}
            ref={(elemento) => registrarFila(item.id, elemento)}
            className={claseFila(item, resaltado)}
            data-download-id={item.id}
          >
            <span className="cq-score">{String(indice + 1).padStart(2, '0')}</span>
            <div className="cq-cartucho">
              <div className="cq-etiqueta">
                <span className="cq-mini">{miniatura(item)}</span>
                <div className="cq-datos">
                  <strong>{item.title}</strong>
                  <small>
                    {item.artist} · {item.format}
                  </small>
                </div>
              </div>
              <div className="cq-vidas" aria-hidden="true">
                {Array.from({ length: SEGMENTOS }, (_, i) => (
                  <i key={i} className={i < llenos ? 'is-on' : ''} />
                ))}
              </div>
              <span className="cq-cartel" title={motivoDe(item)}>
                {cartel}
              </span>
            </div>
            <AccionesFila item={item} {...acciones} />
          </li>
        );
      })}
    </ol>
  );
}
