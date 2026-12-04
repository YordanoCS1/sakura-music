import { useMemo, useState } from 'react';
import { Check, RotateCcw, Search, Trash2, X } from 'lucide-react';
import type { DownloadHistoryItem, ScannedTrack } from '../types';

interface DownloadHistoryPanelProps {
  historial: DownloadHistoryItem[];
  tracks: ScannedTrack[];
  getCoverSrc: (url: string | null) => string;
  onPermitirRedescarga: (urls: string[]) => Promise<void> | void;
  onBorrarRegistro: () => Promise<void> | void;
}

const SIN_CARPETA = 'Sin carpeta';

/** La carpeta contenedora es el grupo de la descarga (el nombre de la playlist). */
function grupoDe(item: DownloadHistoryItem): string {
  if (!item.file_path) return SIN_CARPETA;
  const partes = item.file_path.replace(/\\/g, '/').split('/');
  return partes[partes.length - 2]?.trim() || SIN_CARPETA;
}

function fechaDe(segundos: number): string {
  return new Date(segundos * 1000).toLocaleDateString('es', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Historial de descargas: grupo a la izquierda, portadas protagonistas a la
 * derecha y acciones para deshacer el registro de lo ya bajado.
 */
export default function DownloadHistoryPanel({
  historial,
  tracks,
  getCoverSrc,
  onPermitirRedescarga,
  onBorrarRegistro,
}: DownloadHistoryPanelProps) {
  const [busqueda, setBusqueda] = useState('');
  const [formato, setFormato] = useState('todos');
  const [grupoActivo, setGrupoActivo] = useState('todas');
  const [confirmando, setConfirmando] = useState<
    { tipo: 'grupo'; urls: string[] } | { tipo: 'global' } | null
  >(null);

  const portadas = useMemo(() => {
    const mapa = new Map<string, string>();
    for (const pista of tracks) {
      if (pista.path && pista.cover_url) {
        mapa.set(pista.path.replace(/\\/g, '/').toLowerCase(), pista.cover_url);
      }
    }
    return mapa;
  }, [tracks]);

  const formatos = useMemo(
    () => [...new Set(historial.map((item) => item.format.toUpperCase()))].sort(),
    [historial],
  );

  const porBusqueda = useMemo(() => {
    const texto = busqueda.trim().toLocaleLowerCase('es');
    return historial.filter(
      (item) =>
        (formato === 'todos' || item.format.toUpperCase() === formato) &&
        (texto === '' || `${item.title} ${item.artist}`.toLocaleLowerCase('es').includes(texto)),
    );
  }, [historial, busqueda, formato]);

  const grupos = useMemo(() => {
    const mapa = new Map<string, DownloadHistoryItem[]>();
    for (const item of porBusqueda) {
      const grupo = grupoDe(item);
      const fila = mapa.get(grupo);
      if (fila) fila.push(item);
      else mapa.set(grupo, [item]);
    }
    return [...mapa.entries()].sort(([a], [b]) => a.localeCompare(b, 'es'));
  }, [porBusqueda]);

  const visibles = useMemo(
    () =>
      (grupoActivo === 'todas'
        ? porBusqueda
        : porBusqueda.filter((item) => grupoDe(item) === grupoActivo)
      ).sort((a, b) => b.completed_at - a.completed_at),
    [porBusqueda, grupoActivo],
  );

  const grupoSeleccionado = grupos.find(([nombre]) => nombre === grupoActivo);
  const urlsDelGrupo = grupoSeleccionado?.[1].map((item) => item.url) ?? [];

  const portadaDe = (item: DownloadHistoryItem) => {
    const clave = item.file_path?.replace(/\\/g, '/').toLowerCase() ?? '';
    return getCoverSrc(portadas.get(clave) ?? null);
  };

  if (historial.length === 0) {
    return (
      <div className="hist-panel">
        <p className="hist-vacio">
          Todavía no hay descargas terminadas. Las canciones que bajes aparecerán aquí, agrupadas
          por la carpeta o playlist de origen.
        </p>
      </div>
    );
  }

  return (
    <div className="hist-panel">
      <div className="hist-toolbar">
        <label className="hist-busqueda">
          <Search className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="sr-only">Buscar en el historial</span>
          <input
            type="search"
            value={busqueda}
            onChange={(evento) => setBusqueda(evento.target.value)}
            placeholder="Buscar en el historial"
          />
        </label>
        <div className="hist-chips" role="group" aria-label="Filtrar por formato">
          <button
            type="button"
            className={`hist-chip${formato === 'todos' ? ' is-activo' : ''}`}
            aria-pressed={formato === 'todos'}
            onClick={() => setFormato('todos')}
          >
            Todos
          </button>
          {formatos.map((opcion) => (
            <button
              key={opcion}
              type="button"
              className={`hist-chip${formato === opcion ? ' is-activo' : ''}`}
              aria-pressed={formato === opcion}
              onClick={() => setFormato(opcion)}
            >
              {opcion}
            </button>
          ))}
        </div>
        <span className="hist-total">
          {visibles.length} {visibles.length === 1 ? 'canción' : 'canciones'}
        </span>
      </div>

      <div className="hist-cuerpo">
        <nav className="hist-rail" aria-label="Grupos de descargas">
          <span className="hist-rail-tit">Grupos</span>
          <button
            type="button"
            className={`hist-grupo${grupoActivo === 'todas' ? ' is-activo' : ''}`}
            aria-pressed={grupoActivo === 'todas'}
            onClick={() => {
              setGrupoActivo('todas');
              setConfirmando(null);
            }}
          >
            <span className="hist-grupo-barra" aria-hidden="true" />
            <span className="hist-grupo-nombre">Todas las descargas</span>
            <span className="hist-grupo-num">{porBusqueda.length}</span>
          </button>
          {grupos.map(([nombre, items]) => (
            <button
              key={nombre}
              type="button"
              className={`hist-grupo${grupoActivo === nombre ? ' is-activo' : ''}`}
              aria-pressed={grupoActivo === nombre}
              onClick={() => {
                setGrupoActivo(nombre);
                setConfirmando(null);
              }}
            >
              <span className="hist-grupo-barra" aria-hidden="true" />
              <span className="hist-grupo-nombre">{nombre}</span>
              <span className="hist-minis" aria-hidden="true">
                {items.slice(0, 3).map((item) => {
                  const portada = portadaDe(item);
                  return portada ? (
                    <img key={item.id} className="hist-mini" src={portada} alt="" loading="lazy" />
                  ) : null;
                })}
              </span>
              <span className="hist-grupo-num">{items.length}</span>
            </button>
          ))}
        </nav>

        <section className="hist-detalle" aria-label="Canciones del grupo">
          <header className="hist-detalle-cab">
            <div>
              <h4>{grupoActivo === 'todas' ? 'Todas las descargas' : grupoActivo}</h4>
              <p>
                {visibles.length}{' '}
                {visibles.length === 1 ? 'canción registrada' : 'canciones registradas'}
                {formato !== 'todos' ? ` · ${formato}` : ''}
              </p>
            </div>
            {confirmando?.tipo === 'grupo' ? (
              <div className="hist-confirm">
                <span>¿Quitar {confirmando.urls.length} del registro?</span>
                <button
                  type="button"
                  onClick={() => {
                    void onPermitirRedescarga(confirmando.urls);
                    setConfirmando(null);
                  }}
                >
                  <Check className="w-3.5 h-3.5" aria-hidden="true" /> Quitar
                </button>
                <button type="button" onClick={() => setConfirmando(null)} aria-label="Cancelar">
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : (
              urlsDelGrupo.length > 0 && (
                <button
                  type="button"
                  className="hist-accion"
                  onClick={() => setConfirmando({ tipo: 'grupo', urls: urlsDelGrupo })}
                  title="Quita del registro solo este grupo para poder volver a bajarlo"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Volver a bajar este grupo
                </button>
              )
            )}
          </header>

          {visibles.length === 0 ? (
            <p className="hist-vacio">
              No hay canciones con este filtro. Prueba con otro formato o borra la búsqueda.
            </p>
          ) : (
            <ul className="hist-lista">
              {visibles.map((item) => {
                const portada = portadaDe(item);
                return (
                  <li className="hist-pista" key={item.id}>
                    {portada ? (
                      <img
                        className="hist-portada"
                        src={portada}
                        alt=""
                        width={58}
                        height={58}
                        loading="lazy"
                      />
                    ) : (
                      <span className="hist-portada hist-portada-vacia" aria-hidden="true">
                        ♫
                      </span>
                    )}
                    <div className="hist-info">
                      <strong>{item.title}</strong>
                      <span>{item.artist}</span>
                      <span className="hist-meta">
                        <span className="hist-format">{item.format.toUpperCase()}</span>
                        <span>{fechaDe(item.completed_at)}</span>
                        {grupoActivo === 'todas' && <span>{grupoDe(item)}</span>}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="hist-una"
                      aria-label={`Volver a bajar ${item.title}`}
                      title="Quitar esta canción del registro"
                      onClick={() => setConfirmando({ tipo: 'grupo', urls: [item.url] })}
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>

      <footer className="hist-pie">
        <div>
          <strong>¿Borraste la carpeta de música y el aviso sigue apareciendo?</strong>
          <p>
            El registro guarda el vídeo, no la carpeta. Borrarlo permite volver a bajar todas las
            canciones; el historial se mantiene.
          </p>
        </div>
        {confirmando?.tipo === 'global' ? (
          <div className="hist-confirm">
            <span>¿Borrar el registro completo?</span>
            <button
              type="button"
              onClick={() => {
                void onBorrarRegistro();
                setConfirmando(null);
              }}
            >
              <Check className="w-3.5 h-3.5" aria-hidden="true" /> Borrar
            </button>
            <button type="button" onClick={() => setConfirmando(null)} aria-label="Cancelar">
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="hist-accion hist-accion-peligro"
            onClick={() => setConfirmando({ tipo: 'global' })}
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" /> Borrar registro de descargas
          </button>
        )}
      </footer>
    </div>
  );
}
