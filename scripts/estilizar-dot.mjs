// Convierte el DOT generado por cargo-modules en un grafo con estilo profesional.
import { readFileSync, writeFileSync } from 'node:fs';

const entrada = 'docs/herramientas/cargo-modules-completo.dot';
const salida = 'docs/herramientas/cargo-modules-profesional.dot';
let texto = readFileSync(entrada, 'utf8');

const COLORES = {
  raíz: '#38bdf8',
  catalog: '#a78bfa',
  lyrics: '#a78bfa',
  downloader: '#fbbf24',
  queue: '#fbbf24',
  tools: '#fbbf24',
  library_db: '#34d399',
  library_watcher: '#34d399',
  scanner: '#34d399',
  paths: '#34d399',
  playlists: '#f472b6',
  remote: '#94a3b8',
  logging: '#94a3b8',
  validacion: '#94a3b8',
};

const inicioNode = texto.indexOf('    "sakura_desktop_lib" [label=');
const inicioAristas = texto.indexOf('    "sakura_desktop_lib" -> ');
const cabecera = `digraph {

    /* Generado por cargo-modules y estilizado para la documentación. */
    graph [
        label="Sakura Music · mapa de símbolos Rust\\nsakura_desktop_lib · 324 símbolos · 390 relaciones",
        labelloc=t,
        bgcolor="#0b1020",
        fontname="Segoe UI",
        fontcolor="#e8f4ff",
        fontsize=30,
        pad=0.6,
        nodesep=0.22,
        ranksep=0.5,
        layout=neato,
        overlap=false,
        splines=true,
    ];

    node [
        shape=box,
        style="rounded,filled",
        fontname="Consolas",
        fontsize=9,
        fontcolor="#e8f4ff",
        color="#1b2a4a",
        margin="0.16,0.09",
        height=0.28,
    ];

    edge [
        fontname="Consolas",
        fontsize=7,
        fontcolor="#8ea6c8",
        arrowsize=0.55,
        penwidth=0.6,
    ];

`;

const bloqueNodos = texto.slice(inicioNode, inicioAristas);
const nodosEstilizados = bloqueNodos.replace(
  /^(\s*)"([^"]+)" \[label="([^"]*)",\s*fillcolor="[^"]+"\];(\s*\/\/\s*"[^"]+" node)\s*$/gm,
  (_, indent, id, label, comentario) => {
    const partes = id.split('::');
    const modulo = partes.length > 1 ? partes[1] : 'raíz';
    const color = COLORES[modulo] ?? '#64748b';
    return `${indent}"${id}" [label="${label.replace(/\|/g, '\\n')}", fillcolor="${color}"];${comentario}`;
  },
);

const bloqueAristas = texto.slice(inicioAristas);
const aristasEstilizadas = bloqueAristas.replace(
  /\[label="([^"]+)", color="#000000", style="solid"\]/g,
  (_, etiqueta) => {
    const color = etiqueta === 'owns' ? '#2f6f9e' : etiqueta === 'uses' ? '#7c5cbf' : '#3f5f8f';
    return `[color="${color}", style="solid"]`;
  },
);

writeFileSync(salida, cabecera + nodosEstilizados + '\n' + aristasEstilizadas);
console.log('DOT estilizado escrito en', salida);
