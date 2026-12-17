# Mapa de módulos de Rust con cargo-modules

`cargo-modules` genera un árbol de la estructura interna de un crate y un grafo
Graphviz de sus dependencias. Funciona sobre `src-tauri/Cargo.toml` sin tocar el
código ni los tests.

## Instalación

```powershell
cargo install cargo-modules --locked
```

`--locked` es importante: sin él, la resolución de dependencias mezcla versiones
incompatibles de `unicode-ident` y `unicode-properties` y la compilación falla.

## Comandos vigentes

Los comandos antiguos `cargo modules generate tree` y `cargo modules generate
graph` quedaron obsoletos. En la versión 0.28.0 se usan:

```powershell
# Árbol de módulos (solo la biblioteca, sin funciones, traits ni tipos)
cargo modules structure --lib --no-fns --no-traits --no-types

# Grafo de dependencias entre módulos (sin externos, sysroot ni aristas "use")
cargo modules dependencies --lib --no-externs --no-fns --no-sysroot --no-traits --no-types --no-uses
```

Hay un tercer comando, `cargo modules orphans`, que detecta archivos fuente no
enlazados al árbol de módulos.

Los archivos generados en este repositorio se encuentran en:

- `docs/herramientas/cargo-modules-structure-completo.txt`: árbol textual de `sakura_desktop_lib`.
- `docs/herramientas/cargo-modules-completo.dot`: 324 símbolos y 390 relaciones, sin filtros.
- `docs/herramientas/cargo-modules-profesional.dot`, `.svg` y `.png`: el grafo completo con paleta oscura, colores por dominio y tipografía propia.
- `docs/herramientas/cargo-modules-layout.json`: posiciones reales calculadas por `neato`.
- `docs/herramientas/mapa-rust-interactivo.html`: visor autocontenido con zoom, búsqueda, filtros por dominio, botón «Mostrar funciones» y panel de relaciones. Se abre directamente en el navegador, sin servidor ni dependencias externas.

Para regenerarlos:

```powershell
cd src-tauri
$env:NO_COLOR = '1'
cargo modules structure --lib > ..\docs\herramientas\cargo-modules-structure-completo.txt
cargo modules dependencies --lib --no-externs --no-sysroot > ..\docs\herramientas\cargo-modules-completo.dot
```

Graphviz se instaló en modo portátil (sin permisos de administrador) en
`C:\Users\yordi\graphviz-portable\Graphviz-16.1.2-win64\bin\`. El instalador de
winget se canceló dos veces en el aviso de Windows, así que se descargó el ZIP
oficial de Graphviz 16.1.2 y se descomprimió en esa ruta. Para regenerar las
imágenes, desde la raíz del repositorio:

```powershell
$gv = 'C:\Users\yordi\graphviz-portable\Graphviz-16.1.2-win64\bin\neato.exe'
& $gv -Tjson0 docs\herramientas\cargo-modules-completo.dot > docs\herramientas\cargo-modules-layout.json
node scripts\estilizar-dot.mjs
& $gv -Tsvg docs\herramientas\cargo-modules-profesional.dot -o docs\herramientas\cargo-modules-profesional.svg
& $gv -Tpng -Gdpi=140 docs\herramientas\cargo-modules-profesional.dot -o docs\herramientas\cargo-modules-profesional.png
node scripts\generar-mapa-html.mjs
```

Se usa `neato` porque es el layout declarado en el `.dot` generado por
`cargo-modules`. El PNG se puede insertar directamente en la documentación.
