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
  selectorCarpetas,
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
      {selectorCarpetas}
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
      (_, lista) => `${lista}, '${id}'];`,
      'TEMAS_CON_VISTAS_PROPIAS',
    );
    s = reemplazar(
      s,
      /(export const TEMAS_DISPONIBLES: ThemeOption\[\] = \[[\s\S]*?\n)(\];)/,
      (_, cuerpo, cierre) =>
        `${cuerpo}  { id: '${id}', nombre: '${nombre}', descripcion: 'Skin nueva' },\n${cierre}`,
      'TEMAS_DISPONIBLES',
    );
    // THEME_GLOWS es Record<string, …>. Se inserta tras la entrada de zine; como
    // en SKINS, la clave con guion necesita identificador entre comillas (los
    // mapas tienen valores distintos, así que se reutiliza el import).
    return reemplazar(
      s,
      /(  zine: \{\n[\s\S]*?\n  \},\n)(\};)/,
      (_, zine, cierre) =>
        `${zine}  '${id}': {\n    glow1: 'bg-neutral-300/20',\n    glow2: 'bg-neutral-500/15',\n    accent: 'from-neutral-400 to-neutral-600',\n    badge: 'bg-neutral-400/15 text-neutral-900 border-neutral-500/30',\n  },\n${cierre}`,
      'THEME_GLOWS.zine',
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
      (_, lista) => `export const TEMAS_PROPIOS = new Set([${lista}, '${id}']);`,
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
      (_, lista) => `const ARQUETIPOS: Arquetipo[] = [${lista}, '${id}'];`,
      'ARQUETIPOS',
    );
    return reemplazar(
      s,
      /const TEMAS_OFICIALES: ThemeMode\[\] = \[([^\]]*)\];/,
      (_, lista) => `const TEMAS_OFICIALES: ThemeMode[] = [${lista}, '${id}' as ThemeMode];`,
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

  // 8. El CSS viaja dentro de la skin: `skins/<id>/index.ts` es quien importa
  //    `./<id>.css`, así que App.css no se toca.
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
