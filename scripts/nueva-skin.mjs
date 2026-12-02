#!/usr/bin/env node
/**
 * Crea una skin nueva partiendo de cero: estructura y registro, sin diseño.
 * Uso: node scripts/nueva-skin.mjs <id> "<Nombre visible>"
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const [id, ...resto] = process.argv.slice(2);
const nombre = resto.join(' ');

if (!id || !nombre) {
  console.error('Uso: node scripts/nueva-skin.mjs <id> "<Nombre visible>"');
  process.exit(1);
}
if (!/^[a-z][a-z0-9-]*$/.test(id)) {
  console.error('El id debe ser minúsculas, números o guiones, y empezar con letra.');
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

mkdirSync(destino, { recursive: true });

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
  `/* Identidad visual de ${nombre}: se escribe desde cero. */
.${id}-home h1 {
  font-size: clamp(32px, 5vw, 64px);
}
.${id}-library {
  display: grid;
  gap: 16px;
}
.${id}-lista {
  list-style: none;
  margin: 0;
  padding: 0;
}
`,
);

function parchear(ruta, transformar) {
  const original = readFileSync(ruta, 'utf-8');
  const crlf = original.includes('\r\n');
  const contenido = crlf ? original.replace(/\r\n/g, '\n') : original;
  const resultado = transformar(contenido);
  if (resultado === contenido) throw new Error(`No se pudo parchear ${ruta}`);
  writeFileSync(ruta, crlf ? resultado.replace(/\n/g, '\r\n') : resultado);
}

function insertarTras(contenido, marca, texto) {
  if (!contenido.includes(marca)) throw new Error(`Falta la marca: ${marca}`);
  return contenido.replace(marca, marca + texto);
}

parchear('src/types.ts', (s) =>
  s.replace(
    "export type ThemeMode = 'kawaii' | 'arcade' | 'zine';",
    `export type ThemeMode = 'kawaii' | 'arcade' | 'zine' | '${id}';`,
  ),
);

parchear('src/modules/themes/registry.ts', (s) => {
  s = insertarTras(s, "import zine from './skins/zine';", `\nimport ${id} from './skins/${id}';`);
  return s.replace('  zine,\n};', `  zine,\n  ${id},\n};`);
});

parchear('src/themes/themeCatalog.ts', (s) => {
  s = s.replace(
    "export const TEMAS_CON_VISTAS_PROPIAS: ThemeMode[] = ['kawaii', 'arcade', 'zine'];",
    `export const TEMAS_CON_VISTAS_PROPIAS: ThemeMode[] = ['kawaii', 'arcade', 'zine', '${id}'];`,
  );
  const marca =
    "  { id: 'zine', nombre: 'Zine Pastel', descripcion: 'Fanzine de recortes y tipografía gigante' },";
  s = insertarTras(
    s,
    marca,
    `\n  { id: '${id}', nombre: '${nombre}', descripcion: 'Skin nueva' },`,
  );
  const fin = s.lastIndexOf('};');
  return (
    s.slice(0, fin) +
    `  ${id}: {\n    glow1: 'bg-neutral-300/20',\n    glow2: 'bg-neutral-500/15',\n    accent: 'from-neutral-400 to-neutral-600',\n    badge: 'bg-neutral-400/15 text-neutral-900 border-neutral-500/30',\n  },\n` +
    s.slice(fin)
  );
});

parchear('src/themes/themeMeta.ts', (s) => {
  let resultado = s;
  const marcas = [
    "  zine: '#ff2e88',\n};",
    "  zine: ['#f7f3ed', '#ff2e88', '#14100f'],\n};",
    "  zine: '✦',\n};",
  ];
  const inserciones = [
    `  ${id}: '#888888',\n};`,
    `  ${id}: ['#ffffff', '#888888', '#111111'],\n};`,
    `  ${id}: '✳',\n};`,
  ];
  for (let i = 0; i < marcas.length; i += 1) {
    if (!resultado.includes(marcas[i])) throw new Error(`Falta marca en themeMeta: ${marcas[i]}`);
    resultado = resultado.replace(marcas[i], inserciones[i]);
  }
  return resultado.replace(
    "new Set(['kawaii', 'arcade', 'zine'])",
    `new Set(['kawaii', 'arcade', 'zine', '${id}'])`,
  );
});

parchear('src/themes/themeIcons.ts', (s) => {
  const marcaIconos =
    "  zine: {\n    home: '✦',\n    library: '▤',\n    search: '⌕',\n    queue: '≡',\n    settings: '✎',\n    playlists: '♫',\n    stats: '✷',\n  },\n};";
  const nuevosIconos = `  ${id}: {\n    home: '✳',\n    library: '▤',\n    search: '⌕',\n    queue: '≡',\n    settings: '⚙',\n    playlists: '♫',\n    stats: '◈',\n  },\n};`;
  if (!s.includes(marcaIconos)) throw new Error('Faltan iconos de zine');
  let resultado = s.replace(marcaIconos, nuevosIconos);
  return resultado.replace("  zine: 'symbol',\n};", `  zine: 'symbol',\n  ${id}: 'symbol',\n};`);
});

parchear('src/themes/customThemes.ts', (s) =>
  s.replaceAll("['kawaii', 'arcade', 'zine']", `['kawaii', 'arcade', 'zine', '${id}']`),
);

parchear('src/components/CoverFullscreen.tsx', (s) =>
  s.replace(
    "  zine: ['#14100f', '#ff2e88', '#ffe14d'],\n};",
    `  zine: ['#14100f', '#ff2e88', '#ffe14d'],\n  ${id}: ['#111111', '#888888', '#ffffff'],\n};`,
  ),
);

parchear('src/App.css', (s) => s + `@import './themes/styles/${id}.css';\n`);

console.log(`Skin "${id}" creada y registrada. Ahora diseñá Home.tsx, Library.tsx y ${id}.css.`);
