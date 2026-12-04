// Cola de descargas: estado, restauración entre sesiones, progreso en vivo,
// cancelación y reintento. Persiste en download_queue.json vía comandos Tauri.

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { invoke } from '../lib/puente';
import { listen } from '../lib/puente';
import { notificarDescarga, pedirPermisoNotificaciones } from '../lib/notificaciones';
import {
  aplicarEvento,
  cambioVisible,
  esTerminal,
  firmaDeDescargas,
} from '../lib/progreso-descargas';
import { esActiva, esCompletado, esError } from '../lib/estados-descarga';
import type { DownloadItem, DownloadProgressEvent } from '../types';
import type { PersistedDownload } from '../lib/queue';
import { toPersisted, fromPersisted } from '../lib/queue';

interface UseDownloadQueueDeps {
  currentFolder: string | null;
  defaultMusicDir: string | null;
  downloadFolder: string | null;
  rescanAfterDownload: () => void;
  onAviso?: (mensaje: string) => void;
  onDescargaCompletada?: (titulo: string) => void;
}

function ordenarCola(items: DownloadItem[]): DownloadItem[] {
  return [...items].sort((a, b) => Number(esActiva(b)) - Number(esActiva(a)));
}

/** Los eventos llegan cada línea de yt-dlp; el React sólo necesita una imagen por frame. */
const INTERVALO_PROGRESO = 140;
/** Guardar en disco sólo cuando cambian datos que sobreviven al reinicio. */
const RETARDO_GUARDADO = 350;

export function useDownloadQueue({
  currentFolder,
  defaultMusicDir,
  downloadFolder,
  rescanAfterDownload,
  onAviso,
  onDescargaCompletada,
}: UseDownloadQueueDeps) {
  const [downloads, setDownloads] = useState<DownloadItem[]>([]);
  const downloadsRef = useRef<DownloadItem[]>([]);
  const [downloadFormat, setDownloadFormat] = useState('FLAC');
  const [restoredNotice, setRestoredNotice] = useState<string | null>(null);
  const queueRestoredRef = useRef(false);

  // Restaurar la cola de descargas de la sesión anterior.
  // Las que estaban en curso al cerrar volvieron como `interrumpida` desde
  // la parte Rust: se relanzan con el mismo id, destino y formato.
  useEffect(() => {
    invoke<PersistedDownload[]>('get_download_queue')
      .then((saved) => {
        const restored: DownloadItem[] = (saved || []).map(fromPersisted);
        setDownloads(restored);
        downloadsRef.current = restored;
        queueRestoredRef.current = true;
        const interrupted = restored.filter((d) => d.status === 'interrumpida');
        if (restored.length > 0) {
          setRestoredNotice(
            interrupted.length > 0
              ? `Se restauraron ${restored.length} descargas; ${interrupted.length} se reanudarán solos.`
              : `Se restauraron ${restored.length} descargas de la sesión anterior.`,
          );
        }
        for (const item of interrupted) {
          const dest =
            item.outputDir ||
            downloadFolder ||
            currentFolder ||
            defaultMusicDir ||
            localStorage.getItem('sakura_current_folder') ||
            null;
          invoke('start_download', {
            jobId: item.id,
            url: item.url,
            format: item.format,
            ...(dest ? { outputDir: dest } : {}),
          }).catch((err) => {
            console.error('Error al reanudar descarga:', err);
            const actualizados = downloadsRef.current.map((d) =>
              d.id === item.id ? { ...d, status: `error: ${String(err)}` } : d,
            );
            downloadsRef.current = actualizados;
            setDownloads(actualizados);
          });
        }
      })
      .catch((err) => {
        console.error('Error al restaurar la cola de descargas:', err);
        queueRestoredRef.current = true;
      });
    // La cola se restaura una sola vez al montar. Las carpetas se leen aquí para
    // decidir el destino de las filas interrumpidas; agregarlas como dependencias
    // provocaría otra restauración y descargas duplicadas.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    downloadsRef.current = downloads;
  }, [downloads]);

  // Escuchar eventos en vivo emitidos desde el motor Rust. Agrupamos los
  // eventos que llegan juntos y sólo repintamos cuando algo cambia de verdad:
  // antes cada línea de progreso provocaba un render de toda la app.
  useEffect(() => {
    const pendientes = new Map<string, DownloadProgressEvent>();
    const notificados = new Set<string>();
    let temporizador: number | null = null;

    const vaciar = () => {
      temporizador = null;
      if (pendientes.size === 0) return;
      const eventos = [...pendientes.values()];
      pendientes.clear();
      const actualizados = downloadsRef.current.map((item) => {
        const evento = eventos.find((e) => e.id === item.id);
        return evento ? aplicarEvento(item, evento) : item;
      });
      downloadsRef.current = actualizados;
      setDownloads(actualizados);

      for (const evento of eventos) {
        if (evento.status !== 'completado' || notificados.has(evento.id)) continue;
        notificados.add(evento.id);
        rescanAfterDownload();
        const terminada = actualizados.find((item) => item.id === evento.id);
        notificarDescarga(terminada?.title ?? 'Pista');
        onDescargaCompletada?.(terminada?.title ?? 'Pista');
      }
    };

    const unlistenPromise = listen<DownloadProgressEvent>('download-progress', (event) => {
      const payload = event.payload;
      if (
        !cambioVisible(
          downloadsRef.current.find((item) => item.id === payload.id),
          payload,
        )
      ) {
        return;
      }
      pendientes.set(payload.id, payload);
      if (esTerminal(payload.status)) {
        if (temporizador !== null) window.clearTimeout(temporizador);
        vaciar();
        return;
      }
      if (temporizador === null) {
        temporizador = window.setTimeout(vaciar, INTERVALO_PROGRESO);
      }
    });

    return () => {
      unlistenPromise.then((unlisten) => unlisten());
      if (temporizador !== null) window.clearTimeout(temporizador);
    };
  }, [rescanAfterDownload, onDescargaCompletada]);

  // Persistir la cola tras cada cambio estructural, nunca por progreso.
  const firma = useMemo(() => firmaDeDescargas(downloads), [downloads]);
  useEffect(() => {
    if (!queueRestoredRef.current) return;
    const id = window.setTimeout(() => {
      invoke('save_download_queue', { items: downloadsRef.current.map(toPersisted) }).catch((err) =>
        console.error('Error al guardar la cola de descargas:', err),
      );
    }, RETARDO_GUARDADO);
    return () => window.clearTimeout(id);
  }, [firma]);

  // Iniciar descarga asíncrona real en segundo plano
  const triggerDownload = useCallback(
    async (
      title: string,
      artist: string,
      url: string,
      thumbnail?: string | null,
      customFolder?: string,
    ) => {
      const destino = customFolder || downloadFolder || currentFolder || defaultMusicDir || '.';
      const duplicada = downloadsRef.current.find(
        (item) =>
          item.url === url &&
          (item.outputDir ?? undefined) === destino &&
          item.format === downloadFormat &&
          esActiva(item),
      );
      if (duplicada) {
        onAviso?.('Esa pista ya está en la cola con la misma carpeta y formato.');
        window.dispatchEvent(new CustomEvent('sakura-enfocar-descarga', { detail: duplicada.id }));
        return;
      }
      void pedirPermisoNotificaciones();
      const jobId = `dl-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
      const newJob: DownloadItem = {
        id: jobId,
        title,
        artist,
        url,
        progress: 0,
        speed: 'Conectando...',
        eta: '--:--',
        status: 'en cola',
        format: downloadFormat,
        size: 'Calculando...',
        thumbnail,
        outputDir: destino,
        filePath: null,
        createdAt: Date.now(),
      };

      const siguiente = ordenarCola([newJob, ...downloadsRef.current]);
      downloadsRef.current = siguiente;
      setDownloads(siguiente);
      try {
        await invoke('start_download', {
          jobId,
          url,
          format: downloadFormat,
          outputDir: destino,
          title,
          artist,
        });
      } catch (err) {
        console.error('Error al iniciar descarga:', err);
        const actualizados = downloadsRef.current.map((d) =>
          d.id === jobId ? { ...d, status: `error: ${String(err).replace(/^error:\s*/i, '')}` } : d,
        );
        downloadsRef.current = actualizados;
        setDownloads(actualizados);
      }
    },
    [currentFolder, defaultMusicDir, downloadFolder, downloadFormat, onAviso],
  );

  // Cancelar una descarga puntual (en cola o en curso)
  const cancelDownload = useCallback(async (jobId: string) => {
    try {
      await invoke('cancel_download', { jobId });
      const actualizados = downloadsRef.current.map((d) =>
        d.id === jobId && !esCompletado(d)
          ? { ...d, status: 'cancelado', speed: '--', eta: '--' }
          : d,
      );
      downloadsRef.current = actualizados;
      setDownloads(actualizados);
    } catch (err) {
      console.error('Error al cancelar descarga:', err);
    }
  }, []);

  // Cancelar todo lo pendiente y en curso
  const cancelAllDownloads = useCallback(async () => {
    try {
      await invoke('cancel_all_downloads');
      const actualizados = downloadsRef.current.map((d) =>
        esCompletado(d) || esError(d) ? d : { ...d, status: 'cancelado', speed: '--', eta: '--' },
      );
      downloadsRef.current = actualizados;
      setDownloads(actualizados);
    } catch (err) {
      console.error('Error al cancelar descargas:', err);
    }
  }, []);

  // Quitar las filas terminadas sin tocar las que siguen en curso.
  const clearFinished = useCallback(() => {
    const actualizados = downloadsRef.current.filter((d) => !esCompletado(d));
    downloadsRef.current = actualizados;
    setDownloads(actualizados);
  }, []);

  // Vaciar la cola: mata los trabajos activos y borra todas las filas,
  // incluidas las terminadas, canceladas y con error.
  const clearAllDownloads = useCallback(async () => {
    try {
      await invoke('cancel_all_downloads');
    } catch (err) {
      console.error('Error al vaciar la cola de descargas:', err);
    }
    downloadsRef.current = [];
    setDownloads([]);
  }, []);

  // Mover una fila arriba/abajo para cambiar su prioridad visual.
  const moveDownload = useCallback((id: string, delta: number) => {
    const actuales = downloadsRef.current;
    const indice = actuales.findIndex((item) => item.id === id);
    const destino = indice + delta;
    if (indice === -1 || destino < 0 || destino >= actuales.length) return;
    const copia = [...actuales];
    [copia[indice], copia[destino]] = [copia[destino]!, copia[indice]!];
    downloadsRef.current = copia;
    setDownloads(copia);
  }, []);

  // Reintentar una descarga con los mismos datos (mismo destino si lo tenía)
  const retryDownload = useCallback(
    (item: DownloadItem) => {
      void triggerDownload(
        item.title,
        item.artist,
        item.url,
        item.thumbnail,
        item.outputDir ?? undefined,
      );
    },
    [triggerDownload],
  );

  return {
    downloads,
    setDownloads,
    downloadFormat,
    setDownloadFormat,
    restoredNotice,
    setRestoredNotice,
    triggerDownload,
    cancelDownload,
    cancelAllDownloads,
    clearFinished,
    clearAllDownloads,
    retryDownload,
    moveDownload,
  };
}
