import { ICONOS_TEMA } from '../src/themes/themeIcons';
import { expect, test } from '@playwright/test';

// En el navegador no existe el bridge de Tauri. Lo simulamos para que los
// efectos de arranque reciban respuestas válidas y la prueba se centre en la UI.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    const callbacks = new Map<number, (data: unknown) => void>();
    (window as unknown as Record<string, unknown>).__CALLBACKS_E2E__ = callbacks;
    let siguienteId = 1;
    const respuestas: Record<string, unknown> = {
      check_downloader_tools: {
        ytdlp_available: false,
        ffmpeg_available: false,
        ytdlp_path: null,
        ffmpeg_path: null,
      },
      get_cached_library: [],
      search_library_fts: [],
      remote_is_enabled: false,
      remote_local_ip: '127.0.0.1',
      remote_pin: '123456',
      guardar_imagen:
        'C:\\Users\\Prueba\\Downloads\\Artista - Titulo.png|C:\\Users\\Prueba\\Downloads|Descargas',
      leer_imagen_base64: null,
      abrir_carpeta: null,
      abrir_archivo: null,
      remote_set_enabled: true,
      remote_update_state: null,
      search_catalog_songs: [],
      search_catalog_albums: [],
      get_app_info: {
        engine: 'Tauri 2.0 + Rust Engine',
        rust_version: 'rustc (e2e)',
        memory_usage: '—',
        tracks_loaded: 0,
      },
      get_default_music_dir: null,
      get_download_queue: [],
      tools_status: [],
      doctor_database: {
        mensaje: 'integrity=ok · pistas=0 · índice FTS reconstruido',
        info: {
          integridad: 'ok',
          pistas: 0,
          entradas_fts: 0,
          version_esquema: 2,
          tamano_bytes: 4096,
          ultimo_backup: 'library-auto-v1-1.bak',
          migraciones: '1=FTS5 · 2=índices',
        },
      },
      get_system_logs: '00:00:01 [INFO] lib: Escaneo de prueba',
      vacuum_database: 'Base compactada: 20 KB → 12 KB',
      backup_database: 'Respaldo creado',
      trash_count: 0,
      empty_trash: 0,
      delete_library_track: 'token-e2e',
      restore_deleted_track: 'Disco\\p0.flac',
      read_lyrics: [
        { time: 0.0, text: 'Primera línea' },
        { time: 2.5, text: 'Segunda línea' },
        { time: 5.0, text: 'Estribillo' },
      ],
      search_lyrics: [
        {
          id: 42,
          title: 'Pista 0',
          artist: 'Artista A',
          album: 'Álbum Uno',
          duration: 200,
          instrumental: false,
          plain_lyrics: '',
          synced_lyrics: '[00:00.00]Línea bajada\n[00:03.00]Estribillo bajado',
        },
      ],
      save_track_lyrics: 'Disco\\p0.lrc',
      delete_track_lyrics: null,
      list_playlists: [
        { id: 'pl-1', name: 'Favoritas', created_at: 1, track_count: 2 },
        { id: 'pl-2', name: 'Para el viaje', created_at: 2, track_count: 0 },
      ],
      get_playlist: {
        playlist: { id: 'pl-1', name: 'Favoritas', created_at: 1, track_count: 2 },
        tracks: [
          {
            id: 'l0',
            path: 'Disco\\l0.flac',
            title: 'Canción de lista',
            artist: 'Artista A',
            album: 'Álbum Uno',
            album_artist: null,
            track_number: 1,
            duration: 200,
            duration_str: '3:20',
            format: 'FLAC',
            bitrate_kbps: 900,
            cover_url: null,
            year: 2024,
            genre: 'Jazz',
            file_size: 1000,
          },
        ],
      },
      create_playlist: { id: 'pl-3', name: 'Nueva', created_at: 3, track_count: 0 },
      rename_playlist: null,
      delete_playlist: null,
      playlist_add_tracks: 1,
      playlist_remove_track: null,
      playlist_reorder: null,
    };
    const internals = window as unknown as {
      __TAURI_INTERNALS__: {
        invoke: (cmd: string, args?: unknown) => Promise<unknown>;
        transformCallback: (cb: (data: unknown) => void) => number;
        unregisterCallback: (id: number) => void;
        convertFileSrc: (path: string) => string;
        metadata: { currentWindow: { label: 'main' } };
      };
    };
    (
      window as unknown as {
        __TAURI_EVENT_PLUGIN_INTERNALS__: { unregisterListener: () => void };
      }
    ).__TAURI_EVENT_PLUGIN_INTERNALS__ = { unregisterListener: () => {} };
    internals.__TAURI_INTERNALS__ = {
      metadata: { currentWindow: { label: 'main' } },
      invoke: async (cmd, args) => {
        const global = window as unknown as Record<string, unknown>;
        const historial = global.__HISTORIAL_E2E__;
        const cola = global.__COLA_E2E__;
        const escuchas = (global.__ESCUCHAS_E2E__ ??= {}) as Record<string, number[]>;
        const contadores = (global.__CONTADORES_E2E__ ??= {}) as Record<string, number>;
        if (cmd === 'plugin:event|listen') {
          const datos = args as { event?: string; handler?: number } | undefined;
          if (datos?.event && typeof datos.handler === 'number') {
            (escuchas[datos.event] ??= []).push(datos.handler);
          }
          return 1;
        }
        contadores[cmd] = (contadores[cmd] ?? 0) + 1;
        if (cmd === 'list_download_history' && historial) return historial;
        if (cmd === 'get_download_queue' && cola) return cola;
        if (cmd === 'permitir_redescarga' || cmd === 'borrar_registro_descargas') return true;
        return respuestas[cmd] ?? null;
      },
      transformCallback: (cb) => {
        const id = siguienteId++;
        callbacks.set(id, cb);
        return id;
      },
      unregisterCallback: (id) => callbacks.delete(id),
      convertFileSrc: (path) => path,
    };
  });
});

test('la app arranca, oculta el splash y navega entre pestañas', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('tab', { name: /Biblioteca/ })).toBeVisible();
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });

  const buscar = page.getByRole('tab', { name: /Buscar/ });
  await buscar.click();
  await expect(buscar).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByPlaceholder('Buscar en su música...')).toBeVisible();

  const ajustes = page.getByRole('tab', { name: /Ajustes/ });
  await ajustes.click();
  await expect(ajustes).toHaveAttribute('aria-selected', 'true');
  await page.getByRole('button', { name: 'Sistema' }).click();
  await expect(page.getByText(/Motor nativo/)).toBeVisible();

  await page.getByRole('button', { name: 'Reproductor', exact: true }).click();
  const mini = page.getByRole('button', { name: 'Mini', exact: true });
  await mini.click();
  await expect(mini).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', { name: 'Salir del mini reproductor' })).toBeVisible();
});

test('con el reproductor desactivado no se reproduce audio', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('sakura_player_style', 'off'));
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });

  await expect(page.getByRole('button', { name: 'Activar reproductor' })).toBeVisible();
  expect(await page.locator('audio').evaluate((audio: HTMLAudioElement) => audio.paused)).toBe(
    true,
  );

  await page.getByRole('button', { name: 'Activar reproductor' }).click();
  await expect(page.getByRole('button', { name: 'Activar reproductor' })).toHaveCount(0);
});

test('se puede presentar la canción con el reproductor desactivado', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('sakura_player_style', 'off');
    const pista = {
      id: 'pres1',
      path: 'Disco\\pres1.flac',
      title: 'Canción presentada',
      artist: 'Artista',
      album: 'Álbum de prueba',
      album_artist: null,
      track_number: 1,
      duration: 200,
      duration_str: '3:20',
      format: 'FLAC',
      bitrate_kbps: 900,
      cover_url: null,
      year: 2024,
      genre: 'Jazz',
      file_size: 1000,
    };
    const w = window as unknown as {
      __TAURI_INTERNALS__: { invoke: (cmd: string) => Promise<unknown> };
    };
    const anterior = w.__TAURI_INTERNALS__.invoke;
    w.__TAURI_INTERNALS__.invoke = async (cmd: string, args?: unknown) =>
      cmd === 'get_cached_library' ? [pista] : cmd === 'read_lyrics' ? [] : anterior(cmd, args);
  });
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });

  const presentar = page.getByRole('button', { name: 'Presentar canción' });
  await expect(presentar).toBeVisible();
  await presentar.click();

  const cartel = page.getByRole('dialog', { name: /Presentación de Canción presentada/ });
  await expect(cartel).toBeVisible();
  await expect(cartel).toContainText('Álbum de prueba');
  await expect(cartel).toContainText('FLAC');
  await cartel.getByRole('button', { name: 'Añadir a favoritas' }).click();
  await page.keyboard.press('Escape');
  await expect(cartel).toHaveCount(0);
});

test('doble clic en una pista presenta la canción con el reproductor apagado', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('sakura_player_style', 'off');
    const pista = {
      id: 'doble1',
      path: 'Disco\\doble1.flac',
      title: 'Doble clic',
      artist: 'Artista',
      album: 'Álbum doble',
      album_artist: null,
      track_number: 1,
      duration: 200,
      duration_str: '3:20',
      format: 'FLAC',
      bitrate_kbps: 900,
      cover_url: null,
      year: 2024,
      genre: 'Jazz',
      file_size: 1000,
    };
    const w = window as unknown as {
      __TAURI_INTERNALS__: { invoke: (cmd: string) => Promise<unknown> };
    };
    const anterior = w.__TAURI_INTERNALS__.invoke;
    w.__TAURI_INTERNALS__.invoke = async (cmd: string, args?: unknown) =>
      cmd === 'get_cached_library' ? [pista] : cmd === 'read_lyrics' ? [] : anterior(cmd, args);
  });
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
  await page.getByRole('tab', { name: /Biblioteca/ }).click();

  const fila = page.locator('[data-track-id="doble1"]').first();
  await expect(fila).toBeVisible();
  await fila.dblclick();

  const cartel = page.getByRole('dialog', { name: /Presentación de Doble clic/ });
  await expect(cartel).toBeVisible();
  await expect(cartel).toHaveAttribute('data-skin', 'kawaii');
  await expect(cartel.locator('.cover-full-deco span')).toHaveCount(5);
  await expect(cartel).toContainText('Álbum doble');
  expect(await page.locator('audio').evaluate((audio: HTMLAudioElement) => audio.paused)).toBe(
    true,
  );
  await page.keyboard.press('Escape');
  await expect(cartel).toHaveCount(0);
});

test('la presentación muestra el álbum, navega con atajos y permite exportar', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('sakura_player_style', 'off');
    const pista = (n: number, titulo: string) => ({
      id: `alb${n}`,
      path: `Disco\\alb${n}.flac`,
      title: titulo,
      artist: 'Artista',
      album: 'Álbum completo',
      album_artist: 'Artista',
      track_number: n,
      duration: 120 + n,
      duration_str: '2:00',
      format: 'FLAC',
      bitrate_kbps: 900,
      cover_url: null,
      year: 2024,
      genre: 'Jazz',
      file_size: 1000,
    });
    const w = window as unknown as {
      __TAURI_INTERNALS__: { invoke: (cmd: string) => Promise<unknown> };
    };
    const anterior = w.__TAURI_INTERNALS__.invoke;
    w.__TAURI_INTERNALS__.invoke = async (cmd: string, args?: unknown) => {
      if (cmd === 'get_cached_library')
        return [pista(1, 'Primera'), pista(2, 'Segunda'), pista(3, 'Tercera')];
      if (cmd === 'read_lyrics')
        return [
          { time: 0, text: 'Letra uno' },
          { time: 5, text: 'Letra dos' },
        ];
      return anterior(cmd, args);
    };
  });
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
  await page.getByRole('tab', { name: /Biblioteca/ }).click();
  await page.locator('[data-track-id="alb1"]').first().dblclick();

  const cartel = page.getByRole('dialog', { name: /Presentación de Primera/ });
  await expect(cartel).toBeVisible();
  await expect(cartel.locator('.cover-full-carrusel button')).toHaveCount(3);
  await expect(cartel).toContainText('Ficha del álbum');
  await expect(cartel).toContainText('3 ·');
  await expect(cartel.getByRole('button', { name: 'Exportar tarjeta' })).toBeVisible();
  await cartel.getByRole('button', { name: 'Exportar tarjeta' }).click();
  await expect(page.locator('.action-toast')).toContainText('guardada en Descargas');
  await expect(page.getByRole('button', { name: 'Abrir imagen' })).toBeVisible();

  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('dialog', { name: /Presentación de Segunda/ })).toBeVisible();
  await page.keyboard.press('a');
  await expect(page.locator('.cover-full-inner.is-solo-arte')).toHaveCount(1);
  await expect(page.locator('.cover-full-card')).toHaveCount(0);
  await page.keyboard.press('a');
  await page.keyboard.press('l');
  await expect(page.locator('.cover-full-lyrics')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(cartel).toHaveCount(0);
});

test('la carpeta de exportación persiste en Ajustes', async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem('sakura_export_folder', 'D:\\Música\\Mis exportaciones'),
  );
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
  await page.getByRole('tab', { name: /Ajustes/ }).click();
  await page.getByRole('button', { name: 'Archivos', exact: true }).click();
  await expect(page.getByText('D:\\Música\\Mis exportaciones')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Abrir carpeta actual' })).toBeVisible();
});

test('el tema se cambia desde Ajustes y persiste al recargar', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('tab', { name: /Ajustes/ }).click();

  const arcade = page.getByRole('button', { name: /Kawaii Arcade/ });
  await arcade.click();
  await expect(page.locator('.app-shell')).toHaveAttribute('data-skin', 'arcade');
  await expect(arcade).toHaveAttribute('aria-pressed', 'true');

  const zine = page.getByRole('button', { name: /Zine Pastel/ });
  await zine.click();
  await expect(page.locator('.app-shell')).toHaveAttribute('data-skin', 'zine');

  await page.reload();
  await expect(page.locator('.app-shell')).toHaveAttribute('data-skin', 'zine');
});

test('el tablist responde al teclado', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(2000);
  const biblioteca = page.getByRole('tab', { name: /Biblioteca/ });
  await biblioteca.focus();
  await expect(biblioteca).toBeFocused();

  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: /Buscar/ })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tab', { name: /Buscar/ })).toBeFocused();
});

test('los temas propios usan vistas propias sin el selector de 9 vistas', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });

  const temas = [
    { id: 'kawaii', nombre: 'Kawaii', home: '.tama-home', lib: '[data-library="kawaii"]' },
    { id: 'arcade', nombre: 'Kawaii Arcade', home: '.arcade-home', lib: '[data-library="arcade"]' },
    { id: 'zine', nombre: 'Zine Pastel', home: '.zine-home', lib: '[data-library="zine"]' },
    {
      id: 'herbario',
      nombre: 'Herbario',
      home: '.herbario-home',
      lib: '[data-library="herbario"]',
    },
    {
      id: 'dragon',
      nombre: 'Santuario del Dragón',
      home: '.dragon-home',
      lib: '[data-library="dragon"]',
    },
    {
      id: 'observatorio',
      nombre: 'Observatorio',
      home: '.observatorio-home',
      lib: '[data-library="observatorio"]',
    },
  ];

  for (const tema of temas) {
    await page.getByRole('tab', { name: /Ajustes/ }).click();
    await page
      .locator('.set-theme-copy strong', { hasText: new RegExp(`^${tema.nombre}$`) })
      .click();

    await expect(page.locator('.app-shell')).toHaveAttribute('data-skin', tema.id);
    await expect(page.locator('.titlebar-brand-badge')).toContainText(tema.nombre);

    await page.getByRole('tab', { name: /Inicio/ }).click();
    await expect(page.locator(tema.home)).toBeVisible();
    await expect(page.locator('.lt-view-select')).toBeHidden();

    await page.getByRole('tab', { name: /Biblioteca/ }).click();
    await expect(page.locator(tema.lib)).toBeVisible();
    await expect(page.locator('.lt-view-select')).toBeHidden();
    await expect(page.getByRole('button', { name: /Todas juntas/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Edición en lote/ })).toBeVisible();

    await page.getByRole('tab', { name: /Buscar/ }).click();
    await expect(page.locator('.tsearch')).toBeVisible();
    await page.getByRole('tab', { name: /Cola/ }).click();
    await expect(page.locator('.tqueue')).toBeVisible();
  }
});

test('un tema importado hereda la estructura del skin base', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });

  const tema = {
    id: 'mi-tema',
    nombre: 'Mi Tema',
    descripcion: 'Generado en el probador',
    base: 'arcade',
    css: ".app-shell[data-skin='mi-tema']{--tema-accent:#ff0066 !important;}",
  };

  await page.getByRole('tab', { name: /Ajustes/ }).click();
  await page.locator('.set-json').fill(JSON.stringify(tema));
  await page.getByRole('button', { name: /Importar JSON/ }).click();

  await expect(page.locator('.app-shell')).toHaveAttribute('data-skin', 'mi-tema');
  expect(await page.locator('#sakura-temas-personalizados').textContent()).toContain('ff0066');
  await expect(page.getByRole('tab', { name: /Mi Tema/ })).toHaveCount(0);

  await page.getByRole('tab', { name: /Inicio/ }).click();
  await expect(page.locator('.arcade-home')).toBeVisible();
  await page.getByRole('tab', { name: /Biblioteca/ }).click();
  await expect(page.locator('[data-library="arcade"]')).toBeVisible();
});

test('el generador integrado aplica un tema con su arquetipo', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
  await page.getByRole('tab', { name: /Ajustes/ }).click();
  await page.getByRole('button', { name: /Abrir generador/ }).click();
  const dialog = page.getByRole('dialog', { name: 'Generador de temas' });
  await expect(dialog).toBeVisible();

  await dialog.getByLabel('Arquetipo de diseño').selectOption('zine');
  await dialog.getByRole('button', { name: /Aplicar tema/ }).click();
  await expect(dialog).toHaveCount(0);
  await expect(page.locator('.app-shell')).toHaveAttribute('data-skin', 'mi-tema');

  await page.getByRole('tab', { name: /Inicio/ }).click();
  await expect(page.locator('.zine-home')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.dataset['themeTransition'])).toBe(
    'zine',
  );
});

test('la paleta de comandos navega con ⌘K', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
  await page.keyboard.press('Control+k');
  const paleta = page.getByRole('dialog', { name: 'Paleta de comandos' });
  await expect(paleta).toBeVisible();
  await paleta.getByRole('textbox', { name: 'Buscar comandos' }).fill('Playlists');
  await paleta.getByRole('option', { name: /Playlists/ }).click();
  await expect(page.locator('.playlists-panel')).toBeVisible();
  await expect(page.locator('.playlists-item')).toHaveCount(2);
});

test('las playlists muestran sus pistas', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
  await page
    .getByRole('tab', { name: /Listas/ })
    .first()
    .click();
  await expect(page.locator('.playlists-item')).toHaveCount(2);
  await expect(page.locator('.playlists-detalle-head h2')).toHaveText('Favoritas');
  await expect(page.locator('.playlists-pista')).toHaveCount(1);
  await expect(page.locator('.playlists-pista')).toContainText('Canción de lista');
});

test('las letras .lrc se muestran sincronizadas en el panel', async ({ page }) => {
  await page.addInitScript(() => {
    const tracks = [
      {
        id: 'p0',
        path: 'Disco\\\\p0.flac',
        title: 'Pista 0',
        artist: 'Artista A',
        album: 'Álbum Uno',
        album_artist: null,
        track_number: 1,
        duration: 200,
        duration_str: '3:20',
        format: 'FLAC',
        bitrate_kbps: 900,
        cover_url: null,
        year: 2024,
        genre: 'Jazz',
        file_size: 1000,
      },
    ];
    const internals = window as unknown as {
      __TAURI_INTERNALS__: { invoke: (cmd: string) => Promise<unknown> };
    };
    const anterior = internals.__TAURI_INTERNALS__.invoke;
    internals.__TAURI_INTERNALS__.invoke = async (cmd: string, args?: unknown) => {
      if (cmd === 'get_cached_library') return tracks;
      return anterior(cmd, args);
    };
  });
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
  await page.getByRole('tab', { name: /Biblioteca/ }).click();
  await page
    .getByRole('button', { name: /Reproducir/ })
    .first()
    .click();
  await page.locator('.npr-cover').click();
  const panel = page.getByRole('dialog', { name: 'Ahora reproduciendo' });
  await panel.getByRole('tab', { name: /Letras/ }).click();
  await expect(panel.locator('.np-letra-linea')).toHaveCount(3);
  await expect(panel.locator('.np-letra-linea').first()).toContainText('Primera línea');
});

test('se pueden buscar letras online y aplicarlas a la pista', async ({ page }) => {
  await page.addInitScript(() => {
    const tracks = [
      {
        id: 'p0',
        path: 'Disco\\p0.flac',
        title: 'Pista 0',
        artist: 'Artista A',
        album: 'Álbum Uno',
        album_artist: null,
        track_number: 1,
        duration: 200,
        duration_str: '3:20',
        format: 'FLAC',
        bitrate_kbps: 900,
        cover_url: null,
        year: 2024,
        genre: 'Jazz',
        file_size: 1000,
      },
    ];
    const internals = window as unknown as {
      __TAURI_INTERNALS__: { invoke: (cmd: string) => Promise<unknown> };
    };
    const anterior = internals.__TAURI_INTERNALS__.invoke;
    const bajadas = [
      { time: 0, text: 'Línea bajada' },
      { time: 3, text: 'Estribillo bajado' },
    ];
    let guardadas = false;
    internals.__TAURI_INTERNALS__.invoke = async (cmd: string, args?: unknown) => {
      if (cmd === 'get_cached_library') return tracks;
      if (cmd === 'read_lyrics') return guardadas ? bajadas : [];
      if (cmd === 'save_track_lyrics') {
        guardadas = true;
        return 'Disco\\p0.lrc';
      }
      return anterior(cmd, args);
    };
  });
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
  await page.getByRole('tab', { name: /Biblioteca/ }).click();
  await page
    .getByRole('button', { name: /Reproducir/ })
    .first()
    .click();
  await page.locator('.npr-cover').click();

  const panel = page.getByRole('dialog', { name: 'Ahora reproduciendo' });
  await panel.getByRole('tab', { name: /Letras/ }).click();
  await panel.getByRole('button', { name: /Buscar letras online/ }).click();
  await panel.getByRole('button', { name: /^Buscar$/ }).click();

  const resultado = panel.locator('.np-letras-resultado');
  await expect(resultado).toHaveCount(1);
  await expect(resultado).toContainText('Pista 0');
  await resultado.click();
  await expect(panel.locator('.np-letra-linea')).toHaveCount(2);
  await expect(panel.locator('.np-letra-linea').first()).toContainText('Línea bajada');
});

test('Arcade y Zine adaptan el editor de metadatos a su identidad', async ({ page }) => {
  const temas = [
    { id: 'arcade', cinta: '.arcade-modal-ribbon', texto: 'EDITAR CARTUCHO' },
    { id: 'zine', cinta: '.zine-modal-ribbon', texto: 'RECORTE DE METADATOS' },
  ];

  for (const tema of temas) {
    // La pila de puente se evalúa al cargar; el init script debe registrarse
    // antes del goto para que get_cached_library devuelva pistas.
    await page.addInitScript((t) => {
      localStorage.setItem('sakura_theme', t);
      const tracks = Array.from({ length: 6 }, (_, i) => ({
        id: `meta-${i}`,
        path: `Disco/p${i}.flac`,
        title: `Pista ${i}`,
        artist: `Artista ${i}`,
        album: `Álbum ${i}`,
        album_artist: null,
        track_number: i + 1,
        duration: 200,
        duration_str: '3:20',
        format: 'FLAC',
        bitrate_kbps: 900,
        cover_url: null,
        year: 2024,
        genre: 'Jazz',
        file_size: 1000,
      }));
      const w = window as unknown as { __TAURI_INTERNALS__: { invoke: unknown } };
      w.__TAURI_INTERNALS__ = {
        ...w.__TAURI_INTERNALS__,
        invoke: async (cmd: string) => (cmd === 'get_cached_library' ? tracks : null),
      };
    }, tema.id);

    await page.goto('/');
    await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
    await expect(page.locator('.app-shell')).toHaveAttribute('data-skin', tema.id);

    await page.getByRole('tab', { name: /Biblioteca/ }).click();
    // Al probar varios temas en la misma pestaña se apila un div windows-raiz
    // por cada shell; quedarse con el visible evita estrictos múltiples.
    const biblioteca = page.locator(`[data-library="${tema.id}"]`).last();
    await expect(biblioteca).toBeVisible();
    await biblioteca.getByRole('button', { name: 'Editar metadatos' }).first().click();

    const editor = page.locator(`.theme-modal.tema-${tema.id}`).last();
    await expect(editor).toBeVisible();
    await expect(editor.locator(tema.cinta)).toContainText(tema.texto);
    await page.screenshot({ path: `test-results/referencia-${tema.id}-metadata.png` });

    await editor.getByRole('button', { name: /Cerrar editor de metadatos/ }).click();
    await expect(editor).toHaveCount(0);
  }
});

test('la galería de temas aplica una apariencia', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
  await page.getByRole('tab', { name: /Ajustes/ }).click();
  await page.getByRole('button', { name: /Abrir galería de temas/ }).click();

  const galeria = page.getByRole('dialog', { name: 'Galería de temas' });
  await expect(galeria).toBeVisible();
  await expect(galeria.locator('.galeria-tema')).toHaveCount(9);
  await galeria.locator('.galeria-tema', { hasText: 'Kawaii Arcade' }).click();
  await expect(page.locator('.app-shell')).toHaveAttribute('data-skin', 'arcade');
  await expect(galeria).toHaveCount(0);
});

test('los nueve temas conservan home y biblioteca propias', async ({ page }) => {
  test.setTimeout(90_000);
  const temas = [
    { id: 'kawaii', home: '.tama-home', lib: '[data-library="kawaii"]' },
    { id: 'arcade', home: '.arcade-home', lib: '[data-library="arcade"]' },
    { id: 'zine', home: '.zine-home', lib: '[data-library="zine"]' },
    { id: 'herbario', home: '.herbario-home', lib: '[data-library="herbario"]' },
    { id: 'dragon', home: '.dragon-home', lib: '[data-library="dragon"]' },
    { id: 'observatorio', home: '.observatorio-home', lib: '[data-library="observatorio"]' },
    { id: 'kissaten', home: '.kissaten-home', lib: '[data-library="kissaten"]' },
    { id: 'walkman', home: '.walkman-home', lib: '[data-library="walkman"]' },
    { id: 'tanabata', home: '.tanabata-home', lib: '[data-library="tanabata"]' },
  ];
  for (const tema of temas) {
    await page.addInitScript((id) => localStorage.setItem('sakura_theme', id), tema.id);
    await page.goto('/');
    await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
    await expect(page.locator('.app-shell')).toHaveAttribute('data-skin', tema.id);
    await page.getByRole('tab', { name: /Inicio/ }).click();
    await expect(page.locator(tema.home)).toBeVisible();
    await page.getByRole('tab', { name: /Biblioteca/ }).click();
    await expect(page.locator(tema.lib)).toBeVisible();
  }
});

test('la pestaña de estadísticas resume la biblioteca', async ({ page }) => {
  await page.addInitScript(() => {
    const tracks = [
      {
        id: 'p0',
        path: 'Disco\\p0.flac',
        title: 'A',
        artist: 'Artista A',
        album: 'X',
        album_artist: null,
        track_number: 1,
        duration: 120,
        duration_str: '2:00',
        format: 'FLAC',
        bitrate_kbps: null,
        cover_url: null,
        year: 2019,
        genre: 'Jazz',
        file_size: 1000000,
      },
      {
        id: 'p1',
        path: 'Disco\\p1.flac',
        title: 'B',
        artist: 'Artista B',
        album: 'Y',
        album_artist: null,
        track_number: 1,
        duration: 180,
        duration_str: '3:00',
        format: 'MP3',
        bitrate_kbps: null,
        cover_url: null,
        year: 2021,
        genre: 'Rock',
        file_size: 2000000,
      },
    ];
    const w = window as unknown as {
      __TAURI_INTERNALS__: { invoke: (cmd: string) => Promise<unknown> };
    };
    const anterior = w.__TAURI_INTERNALS__.invoke;
    w.__TAURI_INTERNALS__.invoke = async (cmd: string, args?: unknown) =>
      cmd === 'get_cached_library' ? tracks : anterior(cmd, args);
  });
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
  await page.getByRole('tab', { name: /Datos/ }).click();

  const stats = page.locator('.estadisticas');
  await expect(stats).toBeVisible();
  await expect(stats.locator('.estadisticas-kpi')).toHaveCount(5);
  await expect(stats.locator('.estadisticas-barra')).toHaveCount(2);
  await expect(stats.locator('.estadisticas-decada')).toHaveCount(2);
  await expect(stats.locator('.estadisticas-donut')).toBeVisible();
});

test('el menú contextual de la biblioteca ofrece las acciones de la pista', async ({ page }) => {
  await page.addInitScript(() => {
    const tracks = [
      {
        id: 'ctx1',
        path: 'Disco\\ctx1.flac',
        title: 'Pista contextual',
        artist: 'Artista X',
        album: 'Álbum X',
        album_artist: null,
        track_number: 1,
        duration: 200,
        duration_str: '3:20',
        format: 'FLAC',
        bitrate_kbps: 900,
        cover_url: null,
        year: 2024,
        genre: 'Jazz',
        file_size: 1000,
      },
    ];
    const w = window as unknown as {
      __TAURI_INTERNALS__: { invoke: (cmd: string) => Promise<unknown> };
    };
    const anterior = w.__TAURI_INTERNALS__.invoke;
    w.__TAURI_INTERNALS__.invoke = async (cmd: string, args?: unknown) =>
      cmd === 'get_cached_library' ? tracks : anterior(cmd, args);
  });
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
  await page.getByRole('tab', { name: /Biblioteca/ }).click();
  const fila = page.locator('[data-track-id]').first();
  await expect(fila).toBeVisible();
  await fila.click({ button: 'right' });

  const menu = page.getByRole('menu');
  await expect(menu).toBeVisible();
  await expect(menu.getByRole('menuitem', { name: /Reproducir después/ })).toBeVisible();
  await expect(menu.getByRole('menuitem', { name: /Añadir a playlist/ })).toBeVisible();
  await expect(menu.getByRole('menuitem', { name: /Editar metadatos/ })).toBeVisible();
  await expect(menu.getByRole('menuitem', { name: /Eliminar canción/ })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0);
});

test('Ajustes → Sistema muestra la salud de la base y los registros', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
  await page.getByRole('tab', { name: /Ajustes/ }).click();
  await page.getByRole('button', { name: /Sistema/ }).click();

  const panel = page.locator('.sys-panel');
  await expect(panel).toBeVisible();
  await expect(panel.locator('.sys-stat').first()).toContainText('ok');
  await expect(panel.locator('.sys-stat')).toHaveCount(4);
  await expect(panel.locator('.sys-log')).toContainText('Escaneo de prueba');

  await panel.getByRole('button', { name: /Compactar/ }).click();
  await expect(panel.locator('.sys-estado')).toContainText('Base compactada');
});

test('Ajustes → Archivos agrupa el historial y permite volver a bajar un grupo', async ({
  page,
}) => {
  await page.addInitScript(() => {
    (window as unknown as Record<string, unknown>).__HISTORIAL_E2E__ = [
      {
        id: 'hist-1',
        title: 'Gurenge',
        artist: 'LiSA',
        url: 'https://www.youtube.com/watch?v=abc123',
        format: 'FLAC',
        file_path: 'D:\\Music\\Para el viaje\\LiSA - Gurenge.flac',
        completed_at: 1_700_000_000,
      },
      {
        id: 'hist-2',
        title: 'Otra pista',
        artist: 'Artista B',
        url: 'https://www.youtube.com/watch?v=def456',
        format: 'MP3',
        file_path: 'D:\\Music\\Para el viaje\\Artista B - Otra pista.mp3',
        completed_at: 1_700_000_100,
      },
      {
        id: 'hist-3',
        title: 'Suelta',
        artist: 'Artista C',
        url: 'https://www.youtube.com/watch?v=ghi789',
        format: 'FLAC',
        file_path: 'D:\\Music\\Artista C - Suelta.flac',
        completed_at: 1_700_000_200,
      },
    ];
  });
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
  await page.getByRole('tab', { name: /Ajustes/ }).click();
  await page.getByRole('button', { name: /Archivos/ }).click();

  const panel = page.locator('.hist-panel');
  await expect(panel).toBeVisible();
  await expect(panel.locator('.hist-grupo')).toHaveCount(3);
  await expect(panel.locator('.hist-pista')).toHaveCount(3);

  await panel.getByRole('button', { name: /Para el viaje/ }).click();
  await expect(panel.locator('.hist-pista')).toHaveCount(2);
  await panel.getByRole('button', { name: /Volver a bajar este grupo/ }).click();
  await panel.getByRole('button', { name: /Quitar/ }).click();
  await expect(page.getByText(/ya se pueden volver a descargar/)).toBeVisible();
});

test('un fallo del motor se muestra con su motivo, no como activo', async ({ page }) => {
  await page.addInitScript(() => {
    (window as unknown as Record<string, unknown>).__COLA_E2E__ = [
      {
        id: 'dl-fallo',
        title: 'Sin conexión',
        artist: 'A',
        url: 'https://youtu.be/fallo111',
        format: 'FLAC',
        output_dir: 'D:\\Music',
        status: 'Sin conexión a internet.',
        created_at: 1,
        file_path: null,
      },
      {
        id: 'dl-espera',
        title: 'Esperando',
        artist: 'B',
        url: 'https://youtu.be/espera222',
        format: 'FLAC',
        output_dir: 'D:\\Music',
        status: 'en cola',
        created_at: 2,
        file_path: null,
      },
    ];
  });
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
  await page.getByRole('tab', { name: /Cola/ }).click();

  const fallo = page.locator('[data-download-id="dl-fallo"]');
  await expect(fallo).toHaveClass(/is-error/);
  await expect(fallo).toContainText('Sin conexión a internet.');
  await expect(page.locator('[data-download-id="dl-espera"]')).toContainText('Esperando turno');
  await expect(page.locator('.tqueue-stats')).toContainText('1 activas');
  await expect(page.locator('.tqueue-stats')).toContainText('1 con error');

  await page.evaluate(() => localStorage.setItem('sakura_theme', 'arcade'));
  await page.reload();
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
  await page.getByRole('tab', { name: /Cola/ }).click();
  await expect(page.locator('[data-download-id="dl-fallo"] .cq-cartel')).toContainText(
    'Sin conexión a internet.',
  );
  await expect(page.locator('[data-download-id="dl-espera"] .cq-cartel')).toHaveText('EN COLA');
});

test('la cola se limpia por estados y se vacía con Eliminar todo', async ({ page }) => {
  await page.addInitScript(() => {
    (window as unknown as Record<string, unknown>).__COLA_E2E__ = [
      {
        id: 'dl-a',
        title: 'Terminada',
        artist: 'A',
        url: 'https://youtu.be/aaa111',
        format: 'FLAC',
        output_dir: 'D:\\Music',
        status: 'completado',
        created_at: 1,
        file_path: 'D:\\Music\\a.flac',
      },
      {
        id: 'dl-b',
        title: 'En curso',
        artist: 'B',
        url: 'https://youtu.be/bbb222',
        format: 'FLAC',
        output_dir: 'D:\\Music',
        status: 'descargando',
        created_at: 2,
        file_path: null,
      },
      {
        id: 'dl-c',
        title: 'Otra terminada',
        artist: 'C',
        url: 'https://youtu.be/ccc333',
        format: 'MP3',
        output_dir: 'D:\\Music',
        status: 'completado',
        created_at: 3,
        file_path: 'D:\\Music\\c.mp3',
      },
    ];
  });
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
  await page.getByRole('tab', { name: /Cola/ }).click();

  const filas = page.locator('.cq-fila');
  await expect(filas).toHaveCount(3);
  await page.getByRole('button', { name: /Limpiar terminadas/ }).click();
  await expect(filas).toHaveCount(1);
  await expect(filas.first()).toContainText('En curso');

  await page.getByRole('button', { name: /Eliminar todo/ }).click();
  await page.getByRole('button', { name: 'Eliminar', exact: true }).click();
  await expect(filas).toHaveCount(0);
  await expect(page.locator('.tqueue-empty')).toBeVisible();
});

test('el progreso agrupa eventos y no escribe la cola en cada línea', async ({ page }) => {
  await page.addInitScript(() => {
    (window as unknown as Record<string, unknown>).__COLA_E2E__ = [
      {
        id: 'dl-perf',
        title: 'Pista larga',
        artist: 'Artista',
        url: 'https://www.youtube.com/watch?v=perf123',
        format: 'FLAC',
        output_dir: 'D:\\Music',
        status: 'descargando',
        created_at: 1_767_242_800,
        file_path: null,
      },
    ];
  });
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
  await page.getByRole('tab', { name: /Cola/ }).click();
  await page.waitForTimeout(600);

  const guardadosAntes = await page.evaluate(
    () =>
      ((window as unknown as Record<string, unknown>).__CONTADORES_E2E__ as Record<string, number>)[
        'save_download_queue'
      ] ?? 0,
  );
  expect(guardadosAntes).toBeGreaterThan(0);

  await page.evaluate(() => {
    const global = window as unknown as Record<string, unknown>;
    const ids = ((global.__ESCUCHAS_E2E__ as Record<string, number[]>)['download-progress'] ??= []);
    const callbacks = global.__CALLBACKS_E2E__ as Map<number, (data: unknown) => void>;
    for (let indice = 0; indice < 40; indice += 1) {
      for (const id of ids) {
        callbacks.get(id)?.({
          payload: {
            id: 'dl-perf',
            progress: indice,
            speed: '1MiB/s',
            eta: '00:10',
            status: 'descargando',
            file_path: null,
          },
        });
      }
    }
  });

  await expect(page.locator('.cq-fila')).toContainText('39%', { timeout: 3_000 });
  const guardadosDespues = await page.evaluate(
    () =>
      ((window as unknown as Record<string, unknown>).__CONTADORES_E2E__ as Record<string, number>)[
        'save_download_queue'
      ] ?? 0,
  );
  expect(guardadosDespues).toBe(guardadosAntes);
});

test('cada tema dibuja su cola con una estructura propia', async ({ page }) => {
  await page.addInitScript(() => {
    (window as unknown as Record<string, unknown>).__COLA_E2E__ = [
      {
        id: 'dl-tema',
        title: 'Pista de prueba',
        artist: 'Artista',
        url: 'https://www.youtube.com/watch?v=tema123',
        format: 'FLAC',
        output_dir: 'D:\\Music',
        status: 'descargando',
        created_at: 1_767_242_800,
        file_path: null,
      },
    ];
  });
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });

  const disenos: [string, string][] = [
    ['kawaii', '.cq-kawaii'],
    ['arcade', '.cq-arcade'],
    ['zine', '.cq-zine'],
    ['herbario', '.cq-herbario'],
    ['dragon', '.cq-dragon'],
    ['observatorio', '.cq-observatorio'],
    ['kissaten', '.cq-observatorio'],
    ['walkman', '.cq-arcade'],
    ['tanabata', '.cq-tanabata'],
  ];
  for (const [tema, selector] of disenos) {
    await page.evaluate((id) => localStorage.setItem('sakura_theme', id), tema);
    await page.reload();
    await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
    await page.getByRole('tab', { name: /Cola/ }).click();
    await expect(page.locator(selector)).toBeVisible();
    await expect(page.locator(selector).locator('.cq-fila')).toHaveCount(1);
  }
});

test('la interfaz carga en el celular sin el bridge de Tauri', async ({ page }) => {
  // El navegador del celular no tiene __TAURI_INTERNALS__: ningún módulo de
  // Tauri debe ejecutarse al montar y romper la app.
  await page.addInitScript(() => {
    delete (window as unknown as Record<string, unknown>).__TAURI_INTERNALS__;
  });
  await page.route('**/api/status', (ruta) =>
    ruta.fulfill({
      json: {
        title: 'Pista de prueba',
        artist: 'Artista',
        playing: true,
        position: 10,
        duration: 200,
      },
    }),
  );
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
  await expect(page.getByText('La interfaz encontró un problema')).toHaveCount(0);
  await expect(page.getByRole('tab', { name: /Biblioteca/ })).toBeVisible();
  await expect(page.locator('.remote-status')).toBeVisible({ timeout: 5_000 });
});

test('el control remoto genera un QR con la IP indicada', async ({ page }) => {
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
  await page.getByRole('tab', { name: /Ajustes/ }).click();
  await page.getByRole('button', { name: /Sistema/ }).click();
  await page.getByRole('button', { name: 'Activar control remoto' }).click();

  // Con 127.0.0.1 no se genera el QR: el celular se abriría a sí mismo.
  await expect(page.locator('.set-remoto-qr svg title')).toHaveCount(0);
  await expect(page.locator('.set-remoto-sin-qr')).toBeVisible();

  // Al escribir una IP privada aparece el QR y la URL se actualiza.
  await page.getByLabel('IP de la PC en la red local').fill('192.168.1.23');
  await expect(page.locator('.set-remoto-qr svg title')).toHaveText('QR del control remoto');
  await expect(page.locator('.set-remoto-url')).toHaveText('http://192.168.1.23:17342/?pin=123456');
  await expect(page.locator('.set-remoto-pin')).toContainText('123 456');

  await page.getByRole('button', { name: 'Copiar URL del control remoto' }).click();
  await expect(page.getByRole('button', { name: 'Copiar URL del control remoto' })).toContainText(
    'Copiado',
  );
});

test('el panel ahora suena muestra detalles, album y artista', async ({ page }) => {
  await page.addInitScript(() => {
    const tracks = Array.from({ length: 6 }, (_, i) => ({
      id: 'p' + i,
      path: `Disco\\p${i}.flac`,
      title: 'Pista ' + i,
      artist: i < 3 ? 'Artista A' : 'Artista B',
      album: i < 3 ? 'Álbum Uno' : 'Álbum Dos',
      album_artist: 'Artista A',
      track_number: i + 1,
      duration: 200,
      duration_str: '3:20',
      format: 'FLAC',
      bitrate_kbps: 912,
      cover_url: null,
      year: 2024,
      genre: 'Jazz',
      file_size: 1000,
    }));
    const respuestas: Record<string, unknown> = {
      check_downloader_tools: {
        ytdlp_available: false,
        ffmpeg_available: false,
        ytdlp_path: null,
        ffmpeg_path: null,
      },
      get_cached_library: tracks,
      search_library_fts: [],
      remote_is_enabled: false,
      remote_local_ip: '127.0.0.1',
      remote_pin: '123456',
      guardar_imagen:
        'C:\\Users\\Prueba\\Downloads\\Artista - Titulo.png|C:\\Users\\Prueba\\Downloads|Descargas',
      leer_imagen_base64: null,
      abrir_carpeta: null,
      abrir_archivo: null,
      remote_set_enabled: true,
      remote_update_state: null,
      search_catalog_songs: [],
      search_catalog_albums: [],
      get_app_info: {
        engine: 'Tauri 2.0',
        rust_version: 'rustc',
        memory_usage: '—',
        tracks_loaded: tracks.length,
      },
      get_default_music_dir: null,
      get_download_queue: [],
      tools_status: [],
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
      convertFileSrc: (p: string) => p,
    };
    localStorage.setItem('sakura_theme', 'kawaii');
  });
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
  await page.getByRole('tab', { name: /Biblioteca/ }).click();
  await page
    .getByRole('button', { name: /Reproducir/ })
    .first()
    .click();
  await page.locator('.npr-cover').click();

  const panel = page.getByRole('dialog', { name: 'Ahora reproduciendo' });
  await expect(panel).toBeVisible();
  await expect(panel.locator('.np-specs')).toContainText('FLAC');
  await expect(page.locator('.np-panel.tema-kawaii')).toHaveCount(1);

  await panel.getByRole('tab', { name: /Álbum/ }).click();
  await expect(panel.locator('.np-lista-item')).toHaveCount(3);
  await panel.getByRole('tab', { name: /Artista/ }).click();
  await expect(panel.locator('.np-lista-item')).toHaveCount(3);
});

test('el panel ahora suena usa el glifo propio en los nueve temas', async ({ page }) => {
  test.setTimeout(120_000);
  await page.addInitScript(() => {
    const tracks = [
      {
        id: 'panel-1',
        path: 'Disco\\panel-1.flac',
        title: 'Pista de prueba',
        artist: 'Artista',
        album: 'Álbum',
        album_artist: 'Artista',
        track_number: 1,
        duration: 200,
        duration_str: '3:20',
        format: 'FLAC',
        bitrate_kbps: 912,
        cover_url: null,
        year: 2024,
        genre: 'Jazz',
        file_size: 1000,
      },
    ];
    const respuestas: Record<string, unknown> = {
      check_downloader_tools: {
        ytdlp_available: false,
        ffmpeg_available: false,
        ytdlp_path: null,
        ffmpeg_path: null,
      },
      get_cached_library: tracks,
      search_library_fts: [],
      remote_is_enabled: false,
      get_app_info: { engine: 'Tauri 2.0', rust_version: 'rustc', tracks_loaded: 1 },
      get_default_music_dir: null,
      get_download_queue: [],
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
      convertFileSrc: (p: string) => p,
    };
  });

  const glifos: Record<string, string> = {
    kawaii: '◕',
    arcade: '★',
    zine: '✦',
    herbario: '❧',
    dragon: '龍',
    observatorio: '◎',
    kissaten: '◉',
    walkman: '▶',
    tanabata: '星',
  };
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
  for (const [id, glifo] of Object.entries(glifos)) {
    await page.evaluate((tema) => localStorage.setItem('sakura_theme', tema), id);
    await page.reload();
    await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
    await page.getByRole('tab', { name: /Biblioteca/ }).click();
    await page
      .getByRole('button', { name: /Reproducir/ })
      .first()
      .click();
    await page.locator('.npr-cover').click();
    const panel = page.getByRole('dialog', { name: 'Ahora reproduciendo' });
    await expect(panel).toBeVisible();
    await expect(panel.locator('.np-panel-glifo')).toHaveText(glifo);
    await expect(page.locator(`.np-panel.tema-${id}`)).toHaveCount(1);
  }
});

test('cada tema usa sus propios iconos de navegacion', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('sakura_theme', 'arcade'));
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });

  const iconos = await page.locator('.theme-nav-tab-icon').allTextContents();
  const glifosNav = (id: string) => {
    const g = ICONOS_TEMA[id];
    return [g.home, g.library, g.search, g.queue, g.playlists, g.stats, g.settings];
  };
  expect(iconos).toEqual(glifosNav('arcade'));
  expect(await page.locator('.theme-nav').getAttribute('data-icon-style')).toBe('symbol');

  await page.getByRole('tab', { name: /Ajustes/ }).click();
  await page.getByRole('button', { name: /Zine Pastel/ }).click();
  const iconosZine = await page.locator('.theme-nav-tab-icon').allTextContents();
  expect(iconosZine).toEqual(glifosNav('zine'));
  expect(await page.locator('.theme-nav').getAttribute('data-icon-style')).toBe('symbol');
});

test('el glifo del splash hace handoff continuo con la navegacion', async ({ page }) => {
  test.setTimeout(120_000);
  const glifos: Record<string, string> = {
    kawaii: '♡',
    arcade: '★',
    zine: '✦',
    herbario: '❧',
    dragon: '龍',
    observatorio: '◎',
    kissaten: '◉',
    walkman: '▶',
    tanabata: '星',
  };
  for (const [tema, glifo] of Object.entries(glifos)) {
    await page.addInitScript((id) => localStorage.setItem('sakura_theme', id), tema);
    await page.goto('/');

    await expect(page.locator('#sakura-splash')).toBeVisible();
    const nombre = await page
      .locator('.splash-label')
      .evaluate((el) => getComputedStyle(el).viewTransitionName);
    expect(nombre, `${tema}: transición del glifo`).toBe('sakura-glifo');

    await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
    await expect(page.locator('.theme-nav-glifo'), `${tema}: glifo de la nav`).toHaveText(glifo);

    await expect
      .poll(async () =>
        page.evaluate(() => document.documentElement.classList.contains('splash-handoff')),
      )
      .toBe(false);
  }
});

test('el splash de arranque adopta el tema guardado', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('sakura_theme', 'zine'));
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.getAttribute('data-splash'))).toBe(
    'zine',
  );
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });
});

test('se pueden borrar temas personalizados', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#sakura-splash')).toBeHidden({ timeout: 8_000 });

  // Importamos un tema para que aparezca en el selector.
  const tema = {
    id: 'temporal',
    nombre: 'Tema Temporal',
    descripcion: 'Para borrar',
    base: 'shoji',
    css: ".app-shell[data-skin='temporal']{--tema-accent:#123456 !important;}",
  };
  await page.getByRole('tab', { name: /Ajustes/ }).click();
  await page.locator('.set-json').fill(JSON.stringify(tema));
  await page.getByRole('button', { name: /Importar JSON/ }).click();
  await expect(page.locator('.app-shell')).toHaveAttribute('data-skin', 'temporal');

  // El tema activo se puede borrar y vuelve al tema base.
  await page.getByRole('button', { name: 'Borrar tema Tema Temporal' }).click();
  await expect(page.locator('.app-shell')).toHaveAttribute('data-skin', 'space');
  await expect(page.getByRole('button', { name: /Tema Temporal/ })).toHaveCount(0);
});
