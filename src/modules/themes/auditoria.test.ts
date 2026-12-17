import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { AppTab, ThemeMode } from '../../types';
import {
  TEMAS_CON_VISTAS_PROPIAS,
  TEMAS_DISPONIBLES,
  THEME_GLOWS,
} from '../../themes/themeCatalog';
import { GLIFOS, PREVIEWS, SWATCHES, TEMAS_PROPIOS } from '../../themes/themeMeta';
import { ESTILO_ICONOS, ICONOS_TEMA } from '../../themes/themeIcons';
import { SKINS } from './registry';

/** Los guardianes de identidad: si una skin nueva se registra a medias, esto falla. */
const leer = (ruta: string) => readFileSync(new URL(ruta, import.meta.url), 'utf8');
const TEMAS = Object.keys(SKINS) as ThemeMode[];
const PESTANAS: AppTab[] = ['home', 'library', 'search', 'queue', 'settings', 'playlists', 'stats'];

describe('auditoría de skins', () => {
  it('los nueve temas están en todas las tablas de registro', () => {
    expect(TEMAS).toHaveLength(9);
    for (const id of TEMAS) {
      expect(
        TEMAS_DISPONIBLES.some((tema) => tema.id === id),
        `${id} en el catálogo`,
      ).toBe(true);
      expect(TEMAS_CON_VISTAS_PROPIAS, `${id} con vistas propias`).toContain(id);
      expect(THEME_GLOWS[id], `${id} en THEME_GLOWS`).toBeDefined();
      expect(TEMAS_PROPIOS.has(id), `${id} en TEMAS_PROPIOS`).toBe(true);
      expect(GLIFOS[id], `${id} en GLIFOS`).toBeDefined();
      expect(SWATCHES[id], `${id} en SWATCHES`).toBeDefined();
      expect(PREVIEWS[id], `${id} en PREVIEWS`).toHaveLength(3);
      expect(ESTILO_ICONOS[id], `${id} en ESTILO_ICONOS`).toBeDefined();
      expect(ICONOS_TEMA[id], `${id} en ICONOS_TEMA`).toBeDefined();
      for (const pestana of PESTANAS) {
        expect(ICONOS_TEMA[id][pestana], `${id}.${pestana}`).toBeTruthy();
      }
    }
  });

  it('cada tema tiene glifo propio en la navegación y en el panel «Ahora suena»', () => {
    const nav = leer('../../components/ThemeNav.tsx');
    const panel = leer('../../components/NowPlayingPanel.tsx');
    for (const id of TEMAS) {
      const patron = new RegExp(`${id}:\\s*'[^']+'`);
      expect(nav, `${id} en ThemeNav`).toMatch(patron);
      expect(panel, `${id} en NowPlayingPanel`).toMatch(patron);
    }
  });

  it('cada tema tiene paleta de póster y tonos derivados', () => {
    const poster = leer('../../components/CoverFullscreen.tsx');
    const tonos = leer('../../themes/styles/tonos-oklch.css');
    for (const id of TEMAS) {
      expect(poster, `${id} en COLORES del póster`).toMatch(new RegExp(`${id}:\\s*\\[`));
      expect(tonos, `${id} en tonos OKLCH`).toContain(`--${id}-base:`);
    }
  });

  it('cada tema tiene identidad CSS en presentación, barras y cola', () => {
    const presentacion = leer('../../styles/overlays-and-motion.css');
    const barras = leer('../../themes/styles/barras-unicas.css');
    const cola = leer('../../styles/cola-temas.css');
    for (const id of TEMAS) {
      expect(presentacion, `${id} en la presentación`).toContain(`[data-skin='${id}']`);
      expect(barras, `${id} en cabecera y reproductor`).toContain(`[data-skin='${id}']`);
      expect(cola, `${id} en la cola`).toContain(`tema-${id}`);
    }
  });
});
