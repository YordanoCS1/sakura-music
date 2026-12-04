import { describe, expect, it } from 'vitest';
import type { DownloadItem, DownloadProgressEvent } from '../types';
import { aplicarEvento, cambioVisible, esTerminal, firmaDeDescargas } from './progreso-descargas';

const base: DownloadItem = {
  id: 'dl-1',
  title: 'Gurenge',
  artist: 'LiSA',
  url: 'https://youtu.be/abc123',
  progress: 42,
  speed: '1.2MiB/s',
  eta: '00:15',
  status: 'descargando',
  format: 'FLAC',
  size: '8 MB',
  thumbnail: null,
  outputDir: 'D:\\Music',
  filePath: null,
  createdAt: 1234,
};

const evento = (cambios: Partial<DownloadProgressEvent> = {}): DownloadProgressEvent => ({
  id: base.id,
  progress: base.progress,
  speed: base.speed,
  eta: base.eta,
  status: base.status,
  file_path: null,
  ...cambios,
});

describe('progreso de descargas', () => {
  it('la firma ignora progreso, velocidad, ETA y tamaño', () => {
    const original = firmaDeDescargas([base]);
    const actualizado = aplicarEvento(
      base,
      evento({ progress: 63, speed: '9MiB/s', eta: '00:02' }),
    );
    expect(firmaDeDescargas([actualizado])).toBe(original);
  });

  it('la firma cambia cuando cambia el estado o el archivo', () => {
    const original = firmaDeDescargas([base]);
    expect(firmaDeDescargas([{ ...base, status: 'completado' }])).not.toBe(original);
    expect(firmaDeDescargas([{ ...base, filePath: 'D:\\Music\\a.flac' }])).not.toBe(original);
  });

  it('descarta eventos que no cambian nada visible', () => {
    expect(cambioVisible(base, evento({ progress: 42.4, speed: 'otra' }))).toBe(false);
    expect(cambioVisible(base, evento({ progress: 43 }))).toBe(true);
    expect(cambioVisible(base, evento({ status: 'completado' }))).toBe(true);
    expect(cambioVisible(undefined, evento())).toBe(true);
  });

  it('reconoce estados terminales', () => {
    expect(esTerminal('completado')).toBe(true);
    expect(esTerminal('error: sin conexión')).toBe(true);
    expect(esTerminal('cancelado')).toBe(true);
    expect(esTerminal('descargando')).toBe(false);
  });
});
