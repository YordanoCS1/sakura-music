import {
  AccionesFila,
  claseFila,
  estadoCorto,
  miniatura,
  motivoDe,
  porcentaje,
  type CuerpoQueueProps,
} from './compartido';

/** Cola de Zine: recortes pegados con cinta y progreso a tachones. */
export default function QueueZine({
  items,
  resaltado,
  registrarFila,
  ...acciones
}: CuerpoQueueProps) {
  return (
    <ol className="cq-lista cq-zine">
      {items.map((item, indice) => (
        <li
          key={item.id}
          ref={(elemento) => registrarFila(item.id, elemento)}
          className={claseFila(item, resaltado)}
          data-download-id={item.id}
        >
          <span className="cq-cinta" aria-hidden="true" />
          <div className="cq-recorte">
            <span className="cq-foto">{miniatura(item)}</span>
            <div className="cq-datos">
              <strong>{item.title}</strong>
              <small>
                {item.artist} · {item.format}
              </small>
              <span className="cq-tachon" title={motivoDe(item)}>
                {estadoCorto(item)} · {porcentaje(item).toFixed(0)}%
              </span>
            </div>
            <span className="cq-num">{String(indice + 1).padStart(2, '0')}</span>
          </div>
          <AccionesFila item={item} {...acciones} />
        </li>
      ))}
    </ol>
  );
}
