import { describe, expect, it } from 'vitest';
import type { DownloadItem } from '../types';
import {
  esActiva,
  esError,
  esEstadoError,
  esEstadoTerminal,
  etiquetaEstado,
  motivo,
} from './estados-descarga';

const item = (status: string): DownloadItem => ({
  id: 'dl-1',
  title: 'Pista',
  artist: 'Artista',
  url: 'https://youtu.be/abc123',
  progress: 0,
  speed: '--',
  eta: '--',
  status,
  format: 'FLAC',
  size: '—',
  createdAt: 1,
});

describe('estados de la cola', () => {
  it('reconoce como error los mensajes traducidos del motor', () => {
    for (const estado of [
      'Sin conexión a internet.',
      'El video es privado y no se puede descargar.',
      'YouTube pidió verificación de usuario. Probá más tarde.',
      'error: No se pudo descargar: timeout',
    ]) {
      expect(esEstadoError(estado), estado).toBe(true);
      expect(esError(item(estado)), estado).toBe(true);
      expect(esActiva(item(estado)), estado).toBe(false);
      expect(esEstadoTerminal(estado), estado).toBe(true);
    }
  });

  it('no confunde los estados de espera con errores', () => {
    for (const estado of [
      'en cola',
      'descargando',
      'convirtiendo audio',
      'interrumpida',
      'Reintentando en 2 s…',
      'Probando otro formato…',
    ]) {
      expect(esEstadoError(estado), estado).toBe(false);
      expect(esActiva(item(estado)), estado).toBe(true);
    }
  });

  it('muestra el motivo en vez de un «Con error» genérico', () => {
    expect(motivo(item('error: Sin conexión a internet.'))).toBe('Sin conexión a internet.');
    expect(etiquetaEstado(item('error: Sin conexión a internet.'))).toBe(
      'Sin conexión a internet.',
    );
    expect(etiquetaEstado(item('en cola'))).toBe('Esperando turno');
    expect(etiquetaEstado(item('interrumpida'))).toBe('Interrumpida · se reanuda al abrir');
    expect(etiquetaEstado(item('completado'))).toBe('Terminada');
  });
});
