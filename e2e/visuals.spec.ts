import { expect, test } from '@playwright/test';

// Las snapshots de referencia se generaron en Windows (sufijo -win32). En
// Linux/macOS Playwright busca -linux/-darwin y no las encuentra.
test.skip(process.platform !== 'win32', 'Snapshots visuales generadas en Windows');

// Datos fijos y efectos desactivados para que las capturas sean reproducibles.
test.use({ reducedMotion: 'reduce', viewport: { width: 1280, height: 800 } });

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    const colores = ['8e6bb8', '2b5876', 'd4af37', '3f7d5a', '8e4b8e', 'c14b32'];
    const portada = (color: string) =>
      `data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22%3E%3Crect width=%22120%22 height=%22120%22 fill=%22%23${color}%22/%3E%3Ccircle cx=%2260%22 cy=%2258%22 r=%2226%22 fill=%22%23ffffff%22 opacity=%22.28%22/%3E%3C/svg%3E`;
    const tracks = Array.from({ length: 6 }, (_, i) => ({
      id: `snapshot-${i}`,
      path: `Disco\\pista-${i}.flac`,
      title: `Pista ${i}`,
      artist: `Artista ${i}`,
      album: `Álbum ${i}`,
      album_artist: null,
      track_number: i + 1,
      duration: 200,
      duration_str: '3:20',
      format: 'FLAC',
      bitrate_kbps: null,
      cover_url: portada(colores[i]),
      year: 2024,
      genre: 'Jazz',
      file_size: 12_345_678,
    }));
    const respuestas: Record<string, unknown> = {
      check_downloader_tools: {
        ytdlp_available: true,
        ffmpeg_available: true,
        ytdlp_path: 'bin/yt-dlp',
        ffmpeg_path: 'bin/ffmpeg',
      },
      get_cached_library: tracks,
      get_app_info: {
        engine: 'Tauri 2.0 + Rust Engine',
        rust_version: 'rustc 1.90.0',
        memory_usage: '12.4 MB',
        tracks_loaded: tracks.length,
      },
      get_default_music_dir: null,
      get_download_queue: [
        {
          id: 'dl-visual',
          title: 'Descarga de referencia',
          artist: 'Artista',
          url: 'https://www.youtube.com/watch?v=visual',
          format: 'FLAC',
          output_dir: 'D:\\Music',
          status: 'descargando',
          progress: 42,
          speed: '1.2 MB/s',
          created_at: 1_767_242_800,
          file_path: null,
        },
      ],
      tools_status: [],
      remote_is_enabled: false,
      remote_local_ip: '127.0.0.1',
      search_catalog_songs: [],
      search_catalog_albums: [],
    };
    const w = window as unknown as {
      __TAURI_INTERNALS__: Record<string, unknown>;
      __TAURI_EVENT_PLUGIN_INTERNALS__: Record<string, unknown>;
    };
    w.__TAURI_EVENT_PLUGIN_INTERNALS__ = { unregisterListener: () => {} };
    w.__TAURI_INTERNALS__ = {
      metadata: { currentWindow: { label: 'main' } },
      invoke: async (cmd: string) => respuestas[cmd] ?? null,
      transformCallback: () => 1,
      unregisterCallback: () => {},
      convertFileSrc: (ruta: string) => ruta,
    };

    localStorage.setItem('sakura_ambient_glow', 'false');
    localStorage.setItem('sakura_ambient_particles', 'false');
    localStorage.setItem('sakura_player_style', 'floating');
  });
});

const temas = [
  { id: 'kawaii', home: '.tama-home', lib: '[data-library="kawaii"]', pistas: '[data-track-id]' },
  { id: 'arcade', home: '.arcade-home', lib: '[data-library="arcade"]', pistas: '[data-track-id]' },
  { id: 'zine', home: '.zine-home', lib: '[data-library="zine"]', pistas: '[data-track-id]' },
  {
    id: 'herbario',
    home: '.herbario-home',
    lib: '[data-library="herbario"]',
    pistas: '[data-track-id]',
  },
  { id: 'dragon', home: '.dragon-home', lib: '[data-library="dragon"]', pistas: '[data-track-id]' },
  {
    id: 'observatorio',
    home: '.observatorio-home',
    lib: '[data-library="observatorio"]',
    pistas: '[data-track-id]',
  },
  {
    id: 'kissaten',
    home: '.kissaten-home',
    lib: '[data-library="kissaten"]',
    pistas: '.kissaten-funda',
  },
  {
    id: 'walkman',
    home: '.walkman-home',
    lib: '[data-library="walkman"]',
    pistas: '.walkman-casete-card',
  },
  {
    id: 'tanabata',
    home: '.tanabata-home',
    lib: '[data-library="tanabata"]',
    pistas: '.tanabata-tanzaku',
  },
];

for (const tema of temas) {
  test(`${tema.id}: home y biblioteca propias`, async ({ page }) => {
    await page.addInitScript((t) => localStorage.setItem('sakura_theme', t), tema.id);
    await page.goto('/');
    await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
    await expect(page.locator('.app-shell')).toHaveAttribute('data-skin', tema.id);

    await page.getByRole('tab', { name: /Inicio/ }).click();
    await expect(page.locator(tema.home)).toBeVisible();
    await page.waitForTimeout(250);
    await page.screenshot({ path: `test-results/referencia-${tema.id}-home.png` });

    await page.getByRole('tab', { name: /Biblioteca/ }).click();
    await expect(page.locator(tema.lib)).toBeVisible();
    await expect(page.locator(tema.pistas)).toHaveCount(6);
    await page.waitForTimeout(250);
    await page.screenshot({ path: `test-results/referencia-${tema.id}-library.png` });
  });
}

test('cola y panel ahora suena por tema', async ({ page }) => {
  test.setTimeout(180_000);
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });

  for (const tema of temas) {
    await page.evaluate((id) => localStorage.setItem('sakura_theme', id), tema.id);
    await page.reload();
    await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
    await expect(page.locator('.app-shell')).toHaveAttribute('data-skin', tema.id);

    await page.getByRole('tab', { name: /Cola/ }).click();
    await expect(page.locator('.tqueue')).toBeVisible();
    await page.waitForTimeout(200);
    await page.screenshot({ path: `test-results/referencia-${tema.id}-queue.png` });

    await page.getByRole('tab', { name: /Biblioteca/ }).click();
    await page
      .getByRole('button', { name: /Reproducir/ })
      .first()
      .click();
    await page.locator('.npr-cover').click();
    const panel = page.getByRole('dialog', { name: 'Ahora reproduciendo' });
    await expect(panel).toBeVisible();
    await page.waitForTimeout(200);
    await page.screenshot({ path: `test-results/referencia-${tema.id}-panel.png` });
  }
});

test('buscar y ajustes por tema', async ({ page }) => {
  test.setTimeout(180_000);
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });

  for (const tema of temas) {
    await page.evaluate((id) => localStorage.setItem('sakura_theme', id), tema.id);
    await page.reload();
    await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });

    await page.getByRole('tab', { name: /Buscar/ }).click();
    await expect(page.locator('.tsearch')).toBeVisible();
    await page.waitForTimeout(200);
    await page.screenshot({ path: `test-results/referencia-${tema.id}-search.png` });

    await page.getByRole('tab', { name: /Ajustes/ }).click();
    await expect(page.locator('.settings-view')).toBeVisible();
    await page.waitForTimeout(200);
    await page.screenshot({ path: `test-results/referencia-${tema.id}-settings.png` });
  }
});

test('foco visible en los nueve temas', async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });

  for (const tema of temas) {
    await page.evaluate((id) => localStorage.setItem('sakura_theme', id), tema.id);
    await page.reload();
    await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });

    const boton = page.locator('.theme-nav-tabs button').first();
    await boton.focus();
    const foco = await boton.evaluate((elemento) => {
      const estilo = getComputedStyle(elemento);
      return {
        estilo: estilo.outlineStyle,
        ancho: parseFloat(estilo.outlineWidth),
      };
    });
    expect(foco.estilo, `${tema.id}: estilo de foco`).not.toBe('none');
    expect(foco.ancho, `${tema.id}: grosor de foco`).toBeGreaterThan(0);
  }
});
