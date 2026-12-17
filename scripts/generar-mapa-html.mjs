// Genera un visor HTML autocontenido a partir del layout JSON de neato.
import { readFileSync, writeFileSync } from 'node:fs';

const layout = JSON.parse(readFileSync('docs/herramientas/cargo-modules-layout.json', 'utf8'));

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
const GRUPOS = [
  { id: 'raíz', nombre: 'Comandos de la raíz' },
  {
    id: 'biblioteca',
    nombre: 'Biblioteca',
    modulos: ['library_db', 'library_watcher', 'scanner', 'paths'],
  },
  { id: 'descargas', nombre: 'Descargas', modulos: ['downloader', 'queue', 'tools'] },
  { id: 'metadatos', nombre: 'Metadatos', modulos: ['catalog', 'lyrics'] },
  { id: 'listas', nombre: 'Listas', modulos: ['playlists'] },
  { id: 'sistema', nombre: 'Sistema', modulos: ['remote', 'logging', 'validacion'] },
];
function grupoDe(modulo) {
  for (const g of GRUPOS) {
    if (g.id === modulo || g.modulos?.includes(modulo)) return g.id;
  }
  return 'sistema';
}

const bb = layout.bb.split(',').map(Number);
const alto = bb[3];
const nodos = layout.objects.map((o) => {
  const partes = o.name.split('::');
  const modulo = partes.length > 1 ? partes[1] : 'raíz';
  const [tipo, nombre] = (o.label ?? '').split('|');
  const pos = o.pos.split(',').map(Number);
  return {
    id: o.name,
    nombre: nombre ?? o.name,
    tipo: tipo ?? 'símbolo',
    modulo,
    grupo: grupoDe(modulo),
    color: COLORES[modulo] ?? '#64748b',
    x: pos[0],
    y: alto - pos[1],
    w: Math.round(Number(o.width ?? 1.2) * 72),
    h: Math.round(Number(o.height ?? 0.5) * 72),
  };
});
const porIndice = new Map(layout.objects.map((o) => [o._gvid, o.name]));
const aristas = (layout.edges ?? []).map((e) => ({
  origen: porIndice.get(e.tail),
  destino: porIndice.get(e.head),
  relacion: e.label ?? 'relación',
}));

const datos = { nodos, aristas, ancho: bb[2], alto, grupos: GRUPOS };

const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sakura Music · mapa interactivo de Rust</title>
<style>
  :root{--fondo:#070b14;--panel:#0d1424;--borde:#1e2b45;--texto:#e8f4ff;--suave:#93a7c4;--acento:#38bdf8}
  *{box-sizing:border-box}
  html,body{margin:0;height:100%;background:var(--fondo);color:var(--texto);font-family:'Segoe UI',system-ui,sans-serif}
  #app{display:grid;grid-template-columns:290px minmax(0,1fr) 320px;height:100vh;overflow:hidden}
  aside{background:var(--panel);border-inline-end:1px solid var(--borde);padding:18px;overflow:auto}
  aside.derecha{border-inline-end:0;border-inline-start:1px solid var(--borde)}
  .kicker{font:700 9px ui-monospace,Consolas,monospace;letter-spacing:.22em;color:var(--acento);text-transform:uppercase}
  h1{margin:8px 0 4px;font-size:19px;font-weight:600}
  .sub{margin:0 0 16px;color:var(--suave);font-size:11px;line-height:1.5}
  .stats{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px}
  .stat{padding:9px;border:1px solid var(--borde);border-radius:8px;background:#101a2e}
  .stat b{display:block;font-size:16px;color:var(--acento)}
  .stat small{font-size:9px;color:var(--suave)}
  input[type=search]{width:100%;padding:9px 11px;margin-bottom:12px;border:1px solid var(--borde);border-radius:8px;background:#070b14;color:var(--texto);font-size:12px;outline:none}
  input[type=search]:focus{border-color:var(--acento)}
  .grupo-titulo{margin:14px 0 6px;font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:var(--suave)}
  .filtro{display:flex;align-items:center;gap:8px;padding:5px 0;font-size:11px;cursor:pointer}
  .filtro input{accent-color:var(--acento)}
  .punto{width:9px;height:9px;border-radius:2px;flex:0 0 9px}
  .botones{display:flex;gap:6px;margin-top:16px;flex-wrap:wrap}
  button{padding:7px 10px;font-size:10px;color:var(--texto);background:#101a2e;border:1px solid var(--borde);border-radius:7px;cursor:pointer}
  button:hover{border-color:var(--acento)}
  #lienzo{position:relative;overflow:hidden;background:radial-gradient(circle at 40% 25%,#132444,transparent 55%),#070b14}
  svg{width:100%;height:100%;display:block;cursor:grab}
  svg.arrastrando{cursor:grabbing}
  .arista{stroke:#3a5b8f;stroke-width:1;opacity:.35;fill:none}
  .arista.uses{stroke:#7c5cbf;opacity:.45}
  .nodo{cursor:pointer;opacity:.92}
  .nodo rect{stroke:#1b2a4a;stroke-width:1}
  .nodo text{font:9px Consolas,monospace;fill:#08101e;font-weight:700}
  .nodo:hover{opacity:1}
  .nodo.destacado rect{stroke:#fff;stroke-width:2}
  .nodo.atenuado{opacity:.08}
  .nodo.seleccionado rect{stroke:#fff;stroke-width:2.5;filter:drop-shadow(0 0 6px #fff)}
  .oculto{display:none}
  #pista{position:absolute;left:14px;bottom:12px;font-size:10px;color:var(--suave);background:rgba(7,11,20,.82);padding:6px 9px;border:1px solid var(--borde);border-radius:6px}
  #detalle h2{margin:8px 0;font-size:16px;word-break:break-word}
  #detalle .id{font:10px Consolas,monospace;color:var(--suave);word-break:break-all}
  .etiqueta{display:inline-block;margin:8px 5px 8px 0;padding:4px 8px;font-size:10px;border-radius:6px;color:#08101e;font-weight:700}
  .rel{list-style:none;padding:0;margin:8px 0}
  .rel li{padding:5px 0;border-bottom:1px solid var(--borde);font:10px Consolas,monospace;cursor:pointer;color:var(--acento)}
  .rel li:hover{text-decoration:underline}
  .vacio{color:var(--suave);font-size:11px}
</style>
</head>
<body>
<div id="app">
  <aside>
    <div class="kicker">Sakura Music · herramientas</div>
    <h1>Mapa de módulos Rust</h1>
    <p class="sub">Grafo real de <code>sakura_desktop_lib</code> generado con cargo-modules y posicionado con Graphviz.</p>
    <div class="stats">
      <div class="stat"><b>${nodos.length}</b><small>símbolos</small></div>
      <div class="stat"><b>${aristas.length}</b><small>relaciones</small></div>
      <div class="stat"><b>${nodos.filter((n) => n.tipo.includes('mod')).length}</b><small>módulos</small></div>
      <div class="stat"><b>${nodos.filter((n) => n.tipo.includes('fn')).length}</b><small>funciones</small></div>
    </div>
    <input id="buscar" type="search" placeholder="Buscar símbolo…" autocomplete="off">
    <label class="filtro" style="margin-bottom:6px"><input type="checkbox" id="ver-fns"> Mostrar funciones (276)</label>
    <div class="grupo-titulo">Dominios</div>
    <div id="filtros"></div>
    <div class="botones"><button id="nucleo">Núcleo</button><button id="ajustar">Ver todo</button><button id="reiniciar">Reiniciar</button></div>
  </aside>
  <main id="lienzo">
    <svg id="grafo" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="flecha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#4d6b9e"/></marker></defs>
      <g id="escena"></g>
    </svg>
    <div id="pista">Rueda: zoom · Arrastrar: mover · Clic: ver detalles</div>
  </main>
  <aside class="derecha" id="detalle">
    <div class="kicker">Panel de detalles</div>
    <h2 id="d-titulo">Ningún símbolo seleccionado</h2>
    <div class="id" id="d-id">Haz clic en un nodo del grafo.</div>
    <div id="d-chips"></div>
    <div class="grupo-titulo">Relaciones</div>
    <ul class="rel" id="d-rel"></ul>
  </aside>
</div>
<script>
const DATOS = ${JSON.stringify(datos)};
const porId = new Map(DATOS.nodos.map((n) => [n.id, n]));
const svg = document.getElementById('grafo');
const escena = document.getElementById('escena');
let escala = 1, tx = 0, ty = 0, seleccion = null;
const activos = new Set(DATOS.grupos.map((g) => g.id));

for (const [g, activo] of DATOS.grupos.map((g) => [g, true])) {
  const label = document.createElement('label');
  label.className = 'filtro';
  const color = DATOS.nodos.find((n) => n.grupo === g.id)?.color ?? '#64748b';
  label.innerHTML = '<input type="checkbox" checked data-grupo="' + g.id + '"><span class="punto" style="background:' + color + '"></span>' + g.nombre;
  document.getElementById('filtros').append(label);
}

const lineas = DATOS.aristas.map((a) => {
  const o = porId.get(a.origen), d = porId.get(a.destino);
  if (!o || !d) return null;
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  el.setAttribute('class', 'arista' + (a.relacion === 'uses' ? ' uses' : ''));
  el.setAttribute('x1', o.x + o.w / 2); el.setAttribute('y1', o.y + o.h / 2);
  el.setAttribute('x2', d.x + d.w / 2); el.setAttribute('y2', d.y + d.h / 2);
  el.setAttribute('marker-end', 'url(#flecha)');
  escena.append(el);
  return { el, a };
}).filter(Boolean);

for (const n of DATOS.nodos) {
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.setAttribute('class', 'nodo');
  g.dataset.id = n.id;
  g.dataset.grupo = n.grupo;
  const corto = n.nombre.split('::').pop();
  const ancho = Math.max(52, Math.min(190, n.w));
  const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  rect.setAttribute('x', n.x - ancho / 2); rect.setAttribute('y', n.y - n.h / 2);
  rect.setAttribute('width', ancho); rect.setAttribute('height', n.h);
  rect.setAttribute('rx', 6); rect.setAttribute('fill', n.color);
  const texto = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  texto.setAttribute('x', n.x); texto.setAttribute('y', n.y + 3);
  texto.setAttribute('text-anchor', 'middle');
  texto.textContent = corto.length > 24 ? corto.slice(0, 23) + '…' : corto;
  g.append(rect, texto);
  g.addEventListener('click', (e) => { e.stopPropagation(); seleccionar(n.id); });
  escena.append(g);
}

function aplicarTransform() {
  escena.setAttribute('transform', 'translate(' + tx + ',' + ty + ') scale(' + escala + ')');
}
function nodosVisibles() {
  const verFns = document.getElementById('ver-fns').checked;
  return DATOS.nodos.filter((n) => activos.has(n.grupo) && (verFns || !n.tipo.includes('fn')));
}
function encuadrar(visibles) {
  const rect = svg.getBoundingClientRect();
  if (!visibles.length) return;
  const minX = Math.min(...visibles.map((n) => n.x - n.w / 2));
  const maxX = Math.max(...visibles.map((n) => n.x + n.w / 2));
  const minY = Math.min(...visibles.map((n) => n.y - n.h / 2));
  const maxY = Math.max(...visibles.map((n) => n.y + n.h / 2));
  escala = Math.min(rect.width / (maxX - minX + 180), rect.height / (maxY - minY + 180));
  tx = (rect.width - (maxX - minX) * escala) / 2 - minX * escala;
  ty = (rect.height - (maxY - minY) * escala) / 2 - minY * escala;
  aplicarTransform();
}
function ajustar() { encuadrar(nodosVisibles()); }
function centrarNucleo() {
  const id = 'sakura_desktop_lib';
  const vecinos = new Set([id]);
  for (const a of DATOS.aristas) {
    if (a.origen === id) vecinos.add(a.destino);
    if (a.destino === id) vecinos.add(a.origen);
  }
  encuadrar(nodosVisibles().filter((n) => vecinos.has(n.id)));
}
let arrastrando = false, x0 = 0, y0 = 0;
svg.addEventListener('mousedown', (e) => { arrastrando = true; x0 = e.clientX; y0 = e.clientY; svg.classList.add('arrastrando'); });
window.addEventListener('mouseup', () => { arrastrando = false; svg.classList.remove('arrastrando'); });
window.addEventListener('mousemove', (e) => {
  if (!arrastrando) return;
  tx += e.clientX - x0; ty += e.clientY - y0; x0 = e.clientX; y0 = e.clientY; aplicarTransform();
});
svg.addEventListener('wheel', (e) => {
  e.preventDefault();
  const rect = svg.getBoundingClientRect();
  const px = e.clientX - rect.left, py = e.clientY - rect.top;
  const anterior = escala;
  escala = Math.max(0.08, Math.min(4, escala * (e.deltaY < 0 ? 1.12 : 0.89)));
  tx = px - (px - tx) * (escala / anterior);
  ty = py - (py - ty) * (escala / anterior);
  aplicarTransform();
}, { passive: false });

function seleccionar(id) {
  seleccion = id;
  const n = porId.get(id);
  document.getElementById('d-titulo').textContent = n.nombre.split('::').pop();
  document.getElementById('d-id').textContent = n.id;
  const chips = document.getElementById('d-chips');
  chips.innerHTML = '<span class="etiqueta" style="background:' + n.color + '">' + n.tipo + '</span><span class="etiqueta" style="background:#1e2b45;color:#e8f4ff">' + n.modulo + '</span>';
  const salida = DATOS.aristas.filter((a) => a.origen === id || a.destino === id);
  const lista = document.getElementById('d-rel');
  lista.innerHTML = salida.length ? '' : '<li class="vacio">Sin relaciones registradas.</li>';
  for (const a of salida) {
    const otro = a.origen === id ? a.destino : a.origen;
    const li = document.createElement('li');
    li.textContent = (a.origen === id ? '→ ' : '← ') + otro.split('::').pop() + '  [' + a.relacion + ']';
    li.onclick = () => seleccionar(otro);
    lista.append(li);
  }
  actualizarClases();
}
function actualizarClases() {
  const query = document.getElementById('buscar').value.trim().toLowerCase();
  const verFns = document.getElementById('ver-fns').checked;
  const vecinos = new Set();
  if (seleccion) {
    for (const a of DATOS.aristas) {
      if (a.origen === seleccion) vecinos.add(a.destino);
      if (a.destino === seleccion) vecinos.add(a.origen);
    }
  }
  for (const g of escena.querySelectorAll('.nodo')) {
    const n = porId.get(g.dataset.id);
    const visible = activos.has(n.grupo) && (verFns || !n.tipo.includes('fn'));
    g.classList.toggle('oculto', !visible);
    g.classList.toggle('seleccionado', g.dataset.id === seleccion);
    g.classList.toggle('destacado', !!query && n.id.toLowerCase().includes(query));
    g.classList.toggle('atenuado', !!seleccion && g.dataset.id !== seleccion && !vecinos.has(g.dataset.id));
  }
  for (const { el, a } of lineas) {
    const o = porId.get(a.origen), d = porId.get(a.destino);
    const visibles = nodosVisibles();
    const conjunto = new Set(visibles.map((n) => n.id));
    el.classList.toggle('oculto', !conjunto.has(o.id) || !conjunto.has(d.id));
    el.style.opacity = seleccion && a.origen !== seleccion && a.destino !== seleccion ? '.05' : '';
  }
}
document.querySelectorAll('[data-grupo]').forEach((c) => c.addEventListener('change', () => {
  c.checked ? activos.add(c.dataset.grupo) : activos.delete(c.dataset.grupo);
  actualizarClases();
}));
document.getElementById('ver-fns').addEventListener('change', () => { actualizarClases(); ajustar(); });
document.getElementById('buscar').addEventListener('input', actualizarClases);
document.getElementById('buscar').addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  const q = e.target.value.trim().toLowerCase();
  const primero = DATOS.nodos.find((n) => n.id.toLowerCase().includes(q) && activos.has(n.grupo));
  if (primero) seleccionar(primero.id);
});
function nucleo() {
  const rect = svg.getBoundingClientRect();
  const n = porId.get('sakura_desktop_lib') ?? DATOS.nodos[0];
  escala = 0.9;
  tx = rect.width / 2 - n.x * escala;
  ty = rect.height / 2 - n.y * escala;
  aplicarTransform();
}
document.getElementById('nucleo').onclick = nucleo;
document.getElementById('ajustar').onclick = ajustar;
document.getElementById('reiniciar').onclick = () => {
  document.getElementById('buscar').value = '';
  document.getElementById('ver-fns').checked = false;
  activos.clear(); DATOS.grupos.forEach((g) => activos.add(g.id));
  document.querySelectorAll('#filtros [data-grupo]').forEach((c) => { c.checked = true; });
  seleccion = null; actualizarClases(); ajustar();
};
window.addEventListener('resize', () => { actualizarClases(); ajustar(); });
actualizarClases();
ajustar();
</script>
</body>
</html>
`;

writeFileSync('docs/herramientas/mapa-rust-interactivo.html', html);
console.log('HTML interactivo escrito con', nodos.length, 'nodos y', aristas.length, 'aristas');
