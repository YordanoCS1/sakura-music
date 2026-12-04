import {
  AccionesFila,
  claseFila,
  estadoCorto,
  miniatura,
  motivoDe,
  porcentaje,
  type CuerpoQueueProps,
} from './compartido';

/** Cola de Dragón: rollos pendientes de la viga, con tinta que baja y sello. */
export default function QueueDragon({
  items,
  resaltado,
  registrarFila,
  ...acciones
}: CuerpoQueueProps) {
  return (
    <ol className="cq-lista cq-dragon">
      {items.map((item, indice) => (
        <li
          key={item.id}
          ref={(elemento) => registrarFila(item.id, elemento)}
          className={claseFila(item, resaltado)}
          data-download-id={item.id}
        >
          <span className="cq-clavo" aria-hidden="true" />
          <span className="cq-cordon" aria-hidden="true" />
          <div className="cq-rollo">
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
            <div className="cq-tinta" aria-hidden="true">
              <i style={{ height: `${porcentaje(item)}%` }} />
            </div>
            <span className="cq-sello" title={motivoDe(item)}>
              {estadoCorto(item)}
            </span>
          </div>
          <AccionesFila item={item} {...acciones} />
        </li>
      ))}
    </ol>
  );
}
