#!/usr/bin/env node
/**
 * Crea una skin nueva partiendo de cero: estructura y registro, sin diseño.
 * Uso: node scripts/nueva-skin.mjs <id> "<Nombre visible>"
 *
 * El id es a la vez tipo, clave de registro y prefijo de clases CSS
 * (`.${id}-home`), así que debe ser un identificador simple: `neko` o
 * `neko-club`, nunca `neko--club` ni `neko-`.
 *
 * Al final valida con `tsc --noEmit`; si algo quedó mal, revierte todos los
 * archivos tocados y sale con error, así no deja el proyecto a medio parchear.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const [id, ...resto] = process.argv.slice(2);
const nombre = resto.join(' ').trim();

if (!id || !nombre) {
  console.error('Uso: node scripts/nueva-skin.mjs <id> "<Nombre visible>"');
  console.error('Ejemplo: npm run skin:nueva -- neko "Neko Club"');
  process.exit(1);
}
// `npm run skin:nueva -- neko-club "Neko Club"` entrega el id sin el doble
// guion; los guiones simples entre palabras son válidos, los dobles no.
if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(id)) {
  console.error(
    'Id inválido: usá minúsculas, números y guiones simples entre palabras (ej. "neko-club").',
  );
  process.exit(1);
}
// El nombre se escribe dentro de literales generados: sin comillas ni $.
if (!/^[^`'\\$<>{}]+$/.test(nombre)) {
  console.error('El nombre visible no puede contener comillas, backticks, \\, $, <, > ni {}.');
  process.exit(1);
}
const pascal = id
  .split('-')
  .map((parte) => parte.charAt(0).toUpperCase() + parte.slice(1))
  .join('');

const destino = join('src', 'modules', 'themes', 'skins', id);
if (existsSync(destino)) {
  console.error(`La skin "${id}" ya existe.`);
  process.exit(1);
}

// Archivos del proyecto que se parchean (para poder revertirlos si falla).
const ARCHIVOS_DE_PROYECTO = [
  'src/types.ts',
  'src/modules/themes/registry.ts',
  'src/themes/themeCatalog.ts',
  'src/themes/themeMeta.ts',
  'src/themes/themeIcons.ts',
  'src/themes/customThemes.ts',
  'src/components/CoverFullscreen.tsx',
  'src/modules/themes/registry.test.ts',
  'src/components/ThemeNav.tsx',
  'src/components/NowPlayingPanel.tsx',
  'src/components/queue/cuerpos.ts',
  'src/components/ThemeQueue.tsx',
  'scripts/generar_paletas.mjs',
  'src/themes/styles/barras-unicas.css',
  'e2e/app.spec.ts',
  'e2e/visuals.spec.ts',
];
const respaldo = new Map(ARCHIVOS_DE_PROYECTO.map((ruta) => [ruta, readFileSync(ruta, 'utf-8')]));

try {
  mkdirSync(destino, { recursive: true });
  escribirArchivosDeSkin();
  registrarEnArchivos();
  validar();
} catch (error) {
  // Restauración transparente: se borra la carpeta nueva y se reescriben los
  // originales, de modo que un fallo no deja cambios a medias.
  for (const [ruta, contenido] of respaldo) writeFileSync(ruta, contenido);
  rmSync(destino, { recursive: true, force: true });
  console.error(`Error: ${error instanceof Error ? error.message : error}`);
  console.error('No se modificó ningún archivo.');
  process.exit(1);
}

console.log(
  `Skin "${id}" creada y registrada en ${ARCHIVOS_DE_PROYECTO.length} archivos del proyecto.`,
);
console.log(`Ahora diseñá Home.tsx, Library.tsx y ${id}.css dentro de ${destino}.`);

// ─────────────────────────────────────────────────────────────────────────────

function escribirArchivosDeSkin() {
  writeFileSync(
    join(destino, 'Home.tsx'),
    `import { ArrowRight } from 'lucide-react';
import type { HomeSkinProps } from '../../contrato';

/** Home de ${nombre}. Reemplazar por una estructura propia. */
export default function ${pascal}Home({ trackCount, onNavigate }: HomeSkinProps) {
  return (
    <section className="${id}-home">
      <h1>${nombre}</h1>
      <p>{trackCount} pistas en tu biblioteca.</p>
      <button type="button" onClick={() => onNavigate('library')}>
        Abrir biblioteca <ArrowRight className="w-4 h-4" />
      </button>
    </section>
  );
}
`,
  );

  writeFileSync(
    join(destino, 'Library.tsx'),
    `import type { LibrarySkinProps } from '../../contrato';

/** Biblioteca de ${nombre}. Reemplazar por una estructura propia. */
export default function ${pascal}Library({
  vistaTracks,
  navCarpetas,
  vacio,
  acciones,
  portadaDe,
  onPlayTrack,
}: LibrarySkinProps) {
  return (
    <div className="${id}-library" data-library="${id}">
      <header className="${id}-lib-cabecera">
        <h1>${nombre}</h1>
        {navCarpetas}
      </header>
      {vistaTracks.length === 0 ? (
        vacio
      ) : (
        <ul className="${id}-lista">
          {vistaTracks.map((track) => (
            <li key={track.id} data-track-id={track.id}>
              <span className="${id}-portada">{portadaDe(track)}</span>
              <button type="button" onClick={() => onPlayTrack(track)}>
                {track.title}
              </button>
              {acciones(track)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
`,
  );

  writeFileSync(
    join(destino, 'index.ts'),
    `import type { ThemeSkin } from '../../contrato';
import './${id}.css';
import ${pascal}Home from './Home';
import ${pascal}Library from './Library';

const skin: ThemeSkin = {
  Home: ${pascal}Home,
  Library: ${pascal}Library,
};

export default skin;
`,
  );

  writeFileSync(
    join(destino, `${id}.css`),
    `/* Identidad visual de ${nombre}: se escribe desde cero.
   La navegación y las carpetas de la biblioteca ya vienen de
   barras-unicas.css; aquí solo va lo propio del tema. */
.app-shell[data-skin='${id}'] .${id}-home h1 {
  font-size: clamp(32px, 5vw, 64px);
}
.app-shell[data-skin='${id}'] .${id}-library {
  display: grid;
  gap: 16px;
}
.app-shell[data-skin='${id}'] .${id}-lista {
  list-style: none;
  margin: 0;
  padding: 0;
}
`,
  );

  writeFileSync(join(destino, 'README.txt'), 'Guía: docs/como-agregar-un-tema.md\n');
}

/** Leer, transformar y escribir una sola vez, conservando los finales de línea. */
function parchear(ruta, transformar) {
  const original = readFileSync(ruta, 'utf-8');
  const crlf = original.includes('\r\n');
  const contenido = crlf ? original.replace(/\r\n/g, '\n') : original;
  const resultado = transformar(contenido);
  if (resultado === contenido) throw new Error(`No se pudo parchear ${ruta}`);
  writeFileSync(ruta, crlf ? resultado.replace(/\n/g, '\r\n') : resultado);
}

/** Punto de inserción: reemplazo exacto o error explicando la ancla. */
function reemplazar(contenido, patron, reemplazo, descripcion) {
  const resultado = contenido.replace(patron, reemplazo);
  if (resultado === contenido) {
    throw new Error(
      `No se encontró "${descripcion}". ¿Cambió el formato del archivo? Revisá la guía.`,
    );
  }
  return resultado;
}

/** Inserta una entrada antes del cierre de la sección que empieza en `marca`. */
function insertarEnSeccion(contenido, marca, texto, cierre, descripcion) {
  const inicio = contenido.indexOf(marca);
  if (inicio < 0) {
    throw new Error(`No se encontró la sección ${descripcion}. Revisá la guía.`);
  }
  const fin = contenido.indexOf(cierre, inicio);
  if (fin < 0) {
    throw new Error(`No se encontró el cierre de ${descripcion}. Revisá la guía.`);
  }
  return contenido.slice(0, fin) + texto + contenido.slice(fin);
}

function registrarEnArchivos() {
  // 1. Unión de tipos: agrega el id al final.
  parchear('src/types.ts', (s) =>
    reemplazar(
      s,
      /export type ThemeMode =([^;]+);/,
      (_, miembros) => `export type ThemeMode =${miembros} | '${id}';`,
      'export type ThemeMode',
    ),
  );

  // 2. Registro: import antes de la importación compartida (siempre la última
  //    línea de imports de skins) y entrada en SKINS antes de su `};` de
  //    cierre. No se ancla a `zine`: desde que hay más skins, zine no es la última.
  parchear('src/modules/themes/registry.ts', (s) =>
    reemplazar(
      reemplazar(
        s,
        /(import '\.\/skins\/_compartido';\n)/,
        (_, linea) => `import skin_${pascal} from './skins/${id}';\n${linea}`,
        "import './skins/_compartido'",
      ),
      /(export const SKINS: Partial<Record<ThemeMode, ThemeSkin>> = \{[^}]*)(\};)/,
      (_, cuerpo, cierre) => `${cuerpo}  '${id}': skin_${pascal},\n${cierre}`,
      'objeto SKINS',
    ),
  );

  // 3. Catálogo: temas con vistas propias, entrada visible y glow.
  parchear('src/themes/themeCatalog.ts', (s) => {
    s = reemplazar(
      s,
      /(export const TEMAS_CON_VISTAS_PROPIAS: ThemeMode\[\] = \[[^\]]*)\];/,
      (_, lista) => `${lista}  '${id}',\n];`,
      'TEMAS_CON_VISTAS_PROPIAS',
    );
    s = reemplazar(
      s,
      /(export const TEMAS_DISPONIBLES: ThemeOption\[\] = \[[\s\S]*?\n)(\];)/,
      (_, cuerpo, cierre) =>
        `${cuerpo}  { id: '${id}', nombre: '${nombre}', descripcion: 'Skin nueva' },\n${cierre}`,
      'TEMAS_DISPONIBLES',
    );
    // THEME_GLOWS es Record<string, …> y su última entrada cambia con cada skin:
    // se inserta antes del cierre de la sección, no después de una clave fija.
    return insertarEnSeccion(
      s,
      'export const THEME_GLOWS',
      `\n  '${id}': {\n    glow1: 'bg-neutral-300/20',\n    glow2: 'bg-neutral-500/15',\n    accent: 'from-neutral-400 to-neutral-600',\n    badge: 'bg-neutral-400/15 text-neutral-900 border-neutral-500/30',\n  },`,
      '\n};',
      'THEME_GLOWS',
    );
  });

  // 4. Metadatos: muestra, preview y glifo, cada uno tras la línea de zine.
  parchear('src/themes/themeMeta.ts', (s) => {
    s = reemplazar(
      s,
      /  zine: '#ff2e88',\n/,
      `  zine: '#ff2e88',\n  '${id}': '#888888',\n`,
      'SWATCHES.zine',
    );
    s = reemplazar(
      s,
      /(  zine: \['#f7f3ed', '#ff2e88', '#14100f'\],\n)/,
      `$1  '${id}': ['#ffffff', '#888888', '#111111'],\n`,
      'PREVIEWS.zine',
    );
    s = reemplazar(s, /  zine: '✦',\n/, `  zine: '✦',\n  '${id}': '✳',\n`, 'GLIFOS.zine');
    return reemplazar(
      s,
      /export const TEMAS_PROPIOS = new Set\(\[([^\]]*)\]\);/,
      (_, lista) => `export const TEMAS_PROPIOS = new Set([${lista}  '${id}',\n]);`,
      'TEMAS_PROPIOS',
    );
  });

  // 5. Iconos de navegación y su estilo tipográfico.
  parchear('src/themes/themeIcons.ts', (s) => {
    s = reemplazar(
      s,
      /(export const ICONOS_TEMA[\s\S]*?\n)(\};)/,
      (_, cuerpo, cierre) =>
        `${cuerpo}  '${id}': {\n    home: '✳',\n    library: '▤',\n    search: '⌕',\n    queue: '≡',\n    settings: '⚙',\n    playlists: '♫',\n    stats: '◈',\n  },\n${cierre}`,
      'ICONOS_TEMA',
    );
    return reemplazar(
      s,
      /(export const ESTILO_ICONOS[\s\S]*?\n)(\};)/,
      (_, cuerpo, cierre) => `${cuerpo}  '${id}': 'symbol',\n${cierre}`,
      'ESTILO_ICONOS',
    );
  });

  // 6. Arquetipos de los temas creados en runtime (dos literales de una línea).
  parchear('src/themes/customThemes.ts', (s) => {
    s = reemplazar(
      s,
      /const ARQUETIPOS: Arquetipo\[\] = \[([^\]]*)\];/,
      (_, lista) => `const ARQUETIPOS: Arquetipo[] = [${lista}  '${id}',\n];`,
      'ARQUETIPOS',
    );
    return reemplazar(
      s,
      /const TEMAS_OFICIALES: ThemeMode\[\] = \[([^\]]*)\];/,
      (_, lista) => `const TEMAS_OFICIALES: ThemeMode[] = [${lista}  '${id}' as ThemeMode,\n];`,
      'TEMAS_OFICIALES',
    );
  });

  // 7. Paleta del póster exportado [fondo, acento, texto].
  parchear('src/components/CoverFullscreen.tsx', (s) =>
    reemplazar(
      s,
      /(  zine: \['#14100f', '#ff2e88', '#ffe14d'\],\n)/,
      `$1  '${id}': ['#111111', '#888888', '#ffffff'],\n`,
      'COLORES.zine',
    ),
  );

  // 8. Tests: el registro y la galería deben incluir el tema nuevo.
  parchear('src/modules/themes/registry.test.ts', (s) => {
    s = insertarEnSeccion(s, 'const ids = [', `\n    '${id}',`, '\n  ];', 'ids de skins');
    return reemplazar(
      s,
      /('tanabata',)(\n    \] as ThemeMode\[\]\))/,
      `$1\n      '${id}'$2`,
      'lista del catálogo en registry.test.ts',
    );
  });
  parchear('e2e/app.spec.ts', (s) => {
    s = reemplazar(
      s,
      /\.galeria-tema'\)\)\.toHaveCount\(9\)/,
      ".galeria-tema')).toHaveCount(10)",
      'número de temas en la galería',
    );
    s = reemplazar(
      s,
      /los nueve temas conservan home y biblioteca propias/,
      'los diez temas conservan home y biblioteca propias',
      'título del E2E de temas',
    );
    return insertarEnSeccion(
      s,
      'const temas = [',
      `\n    { id: '${id}', home: '.${id}-home', lib: '[data-library="${id}"]' },`,
      '\n  ];',
      'lista de temas del E2E',
    );
  });
  parchear('e2e/visuals.spec.ts', (s) =>
    insertarEnSeccion(
      s,
      'const temas = [',
      `\n  { id: '${id}', home: '.${id}-home', lib: '[data-library="${id}"]', pistas: '[data-track-id]' },`,
      '\n];',
      'lista de temas del loop visual',
    ),
  );

  // 9. Glifos de las barras y del panel «Ahora suena».
  for (const ruta of ['src/components/ThemeNav.tsx', 'src/components/NowPlayingPanel.tsx']) {
    parchear(ruta, (s) =>
      reemplazar(s, /  zine: '✦',\n/, `  zine: '✦',\n  '${id}': '✳',\n`, `GLIFOS de ${ruta}`),
    );
  }

  // 10. Cola, paleta derivada y estilos mínimos de cabecera/reproductor.
  parchear('src/components/queue/cuerpos.ts', (s) => {
    s = reemplazar(
      s,
      /(  tanabata: QueueObservatorio,\n)/,
      `$1  '${id}': QueueObservatorio,\n`,
      'CUERPOS',
    );
    return insertarEnSeccion(
      s,
      'export const TEXTOS',
      `\n  '${id}': {\n    glifo: '✳',\n    etiqueta: 'NUEVA · MOTOR RUST',\n    titulo: 'Descargas en cola',\n    nota: 'Cada pista espera su turno con yt-dlp + ffmpeg.',\n  },`,
      '\n};',
      'TEXTOS',
    );
  });
  parchear('src/components/ThemeQueue.tsx', (s) =>
    insertarEnSeccion(s, 'const BASE_CSS', `\n  '${id}': 'tema-observatorio',`, '\n};', 'BASE_CSS'),
  );
  parchear('scripts/generar_paletas.mjs', (s) =>
    insertarEnSeccion(s, 'const ACENTOS', `\n  '${id}': '#888888',`, '\n};', 'ACENTOS'),
  );
  parchear('src/themes/styles/barras-unicas.css', (s) =>
    reemplazar(
      s,
      /$/,
      `\n/* ${nombre}: estilos mínimos; reemplazar por la identidad de la skin. */\n.app-shell[data-skin='${id}'] .npr-shell {\n  border-color: #888888;\n}\n`,
      'barras-unicas.css',
    ),
  );

  // 11. El CSS viaja dentro de la skin: `skins/<id>/index.ts` es quien importa
  //     `./<id>.css`, así que App.css no se toca.
}

/** Falla si un CSS importado no existe o el proyecto ya no compila. */
function validar() {
  // tsc no ve los `@import` de CSS: se comprueba que cada ruta relativa de
  // App.css y de los `index.ts` de las skins resuelva a un archivo real.
  const fuentes = ['src/App.css', `src/modules/themes/skins/${id}/index.ts`];
  for (const fuente of fuentes) {
    const directorio = fuente.slice(0, fuente.lastIndexOf('/'));
    const contenido = readFileSync(fuente, 'utf-8');
    for (const [, ruta] of contenido.matchAll(/(?:@import|import)\s+'(\.[^']+)';/g)) {
      const sinExtension = ruta.replace(/\.(css|ts|tsx)$/, '');
      const bases = [
        join(directorio, ruta),
        join(directorio, `${sinExtension}.tsx`),
        join(directorio, `${sinExtension}.ts`),
        join(directorio, sinExtension, 'index.tsx'),
        join(directorio, sinExtension, 'index.ts'),
      ];
      if (!bases.some((rutaAbsoluta) => existsSync(rutaAbsoluta))) {
        throw new Error(`${fuente} importa "${ruta}", que no existe.`);
      }
    }
  }

  try {
    execFileSync(process.execPath, ['node_modules/typescript/bin/tsc', '--noEmit'], {
      stdio: 'pipe',
      encoding: 'utf-8',
    });
  } catch (error) {
    const salida = `${error.stdout ?? ''}${error.stderr ?? ''}`.trim();
    throw new Error(
      `tsc no pasa después del cambio:\n${salida.split('\n').slice(0, 8).join('\n')}`,
    );
  }
}
