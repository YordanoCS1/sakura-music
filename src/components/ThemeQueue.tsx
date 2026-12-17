import { useEffect, useRef, useState } from 'react';
import type { DownloadItem, ThemeMode } from '../types';
import { esActiva, esCancelado, esCompletado, esError } from '../lib/estados-descarga';
import { CUERPOS, TEXTOS } from './queue/cuerpos';

interface ThemeQueueProps {
  theme: ThemeMode;
  downloads: DownloadItem[];
  restoredNotice: string | null;
  onClearNotice: () => void;
  onGoSearch: () => void;
  onGoLibrary?: () => void;
  onCancelAll: () => void;
  onCancel: (jobId: string) => void;
  onRetry: (item: DownloadItem) => void;
  onClearFinished: () => void;
  onClearAll: () => void;
  onMoveDownload: (id: string, delta: number) => void;
}

type Filtro = 'todas' | 'activas' | 'terminadas' | 'errores' | 'canceladas';

/**
 * Los temos nuevos reutilizan una de las composiciones existentes. Esta clase
 * extra hace que hereden también su CSS sin duplicar las reglas.
 */
const BASE_CSS: Partial<Record<ThemeMode, string>> = {
  kissaten: 'tema-observatorio',
  walkman: 'tema-arcade',
  tanabata: 'tema-tanabata',
};

/** Cola de descargas: la estructura cambia con el tema, la lógica no. */
export default function ThemeQueue({
  theme,
  downloads,
  restoredNotice,
  onClearNotice,
  onGoSearch,
  onCancelAll,
  onCancel,
  onRetry,
  onClearFinished,
  onClearAll,
  onMoveDownload,
}: ThemeQueueProps) {
  const [resaltado, setResaltado] = useState<string | null>(null);
  const [confirmandoVaciado, setConfirmandoVaciado] = useState(false);
  const filasRef = useRef<Record<string, HTMLLIElement | null>>({});
  const [filtro, setFiltro] = useState<Filtro>('todas');

  useEffect(() => {
    const enfocar = (evento: Event) => {
      const id = (evento as CustomEvent<string>).detail;
      setResaltado(id);
      filasRef.current[id]?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      window.setTimeout(() => setResaltado(null), 2500);
    };
    window.addEventListener('sakura-enfocar-descarga', enfocar);
    return () => window.removeEventListener('sakura-enfocar-descarga', enfocar);
  }, []);

  const registrarFila = (id: string, elemento: HTMLLIElement | null) => {
    filasRef.current[id] = elemento;
  };

  const activas = downloads.filter(esActiva).length;
  const terminadas = downloads.filter(esCompletado).length;
  const conError = downloads.filter(esError).length;
  const canceladas = downloads.filter(esCancelado).length;
  const visibles = downloads.filter((item) => {
    if (filtro === 'activas') return esActiva(item);
    if (filtro === 'terminadas') return esCompletado(item);
    if (filtro === 'errores') return esError(item);
    if (filtro === 'canceladas') return esCancelado(item);
    return true;
  });

  const Cuerpo = CUERPOS[theme] ?? CUERPOS.kawaii;
  const texto = TEXTOS[theme] ?? TEXTOS.kawaii;

  return (
    <div className={`tqueue tema-${theme} ${BASE_CSS[theme] ?? ''}`}>
      <header className="tqueue-hero">
        <span className="tqueue-glifo" aria-hidden="true">
          {texto.glifo}
        </span>
        <div className="tqueue-hero-copy">
          <p>{texto.etiqueta}</p>
          <h2>{texto.titulo}</h2>
          <span>{texto.nota}</span>
        </div>
        <div className="tqueue-stats">
          <span>{activas} activas</span>
          <span>{terminadas} completadas</span>
          {conError > 0 && <span>{conError} con error</span>}
        </div>
      </header>

      {restoredNotice && (
        <div className="tqueue-notice">
          <span>{restoredNotice}</span>
          <button type="button" onClick={onClearNotice}>
            Entendido
          </button>
        </div>
      )}

      {downloads.length > 0 && (
        <div className="tqueue-actions">
          {activas > 0 && (
            <button type="button" onClick={onCancelAll} className="tqueue-danger">
              Cancelar todo
            </button>
          )}
          <button type="button" onClick={onClearFinished} className="tqueue-ghost">
            Limpiar terminadas
          </button>
          {confirmandoVaciado ? (
            <span className="tqueue-confirm">
              <span>¿Eliminar toda la cola?</span>
              <button
                type="button"
                onClick={() => {
                  onClearAll();
                  setConfirmandoVaciado(false);
                }}
              >
                Eliminar
              </button>
              <button type="button" onClick={() => setConfirmandoVaciado(false)}>
                Cancelar
              </button>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmandoVaciado(true)}
              className="tqueue-danger"
            >
              Eliminar todo
            </button>
          )}
        </div>
      )}

      {visibles.length === 0 ? (
        <div className="tqueue-empty">
          <span className="tqueue-empty-mark" aria-hidden="true">
            {texto.glifo}
          </span>
          <h3>No hay descargas en esta vista</h3>
          <p>Buscá canciones en YouTube o pegue enlaces directos para llenar la cola.</p>
          <button type="button" onClick={onGoSearch}>
            Buscar música →
          </button>
        </div>
      ) : (
        <>
          <div className="tqueue-filtros">
            <label htmlFor="tqueue-filtro">Filtrar</label>
            <select
              id="tqueue-filtro"
              value={filtro}
              onChange={(evento) => setFiltro(evento.target.value as Filtro)}
            >
              <option value="todas">Todas</option>
              <option value="activas">En curso ({activas})</option>
              <option value="terminadas">Terminadas ({terminadas})</option>
              <option value="errores">Con error ({conError})</option>
              <option value="canceladas">Canceladas ({canceladas})</option>
            </select>
          </div>
          <Cuerpo
            items={visibles}
            resaltado={resaltado}
            registrarFila={registrarFila}
            onCancel={onCancel}
            onRetry={onRetry}
            onMove={onMoveDownload}
          />
        </>
      )}
    </div>
  );
}
