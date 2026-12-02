# 0013. Playlists persistentes en SQLite

- **Estado:** Aceptada (2026-11-19)
- **Decisión anterior:** no existían; la app sólo tenía favoritos en `localStorage`.

## Contexto

Los favoritos son un único conjunto global y no alcanzan para agrupar música por
contexto (viaje, estudio, entrenamiento). La biblioteca ya vive en SQLite, así
que agregar dos tablas relacionadas no introduce un nuevo sistema de
persistencia.

## Decisión

Dos tablas: `playlists(id, name, created_at)` y
`playlist_tracks(playlist_id, path, position)` con `PRAGMA foreign_keys = ON` y
`ON DELETE CASCADE`. Se guarda la **ruta**, no una copia de los tags: la lista
muestra siempre los metadatos vigentes de `library_tracks`. Si una pista deja
de estar en la biblioteca, deja de aparecer en la lista.

La UI es una sexta pestaña (`playlists`) con un panel por tema. El reorden se
manda como un array ordenado de rutas (`playlist_reorder`).

## Alternativas

- **Guardar el `ScannedTrack` completo en JSON:** se desactualiza al editar tags
  y duplica datos.
- **Guardar playlists en `localStorage`:** no escala, no se puede consultar con
  SQL y quedaría fuera del doctor/backup de la base.

## Consecuencias

- El backup de `library.sqlite3` incluye las playlists sin trabajo extra.
- Hay ocho comandos IPC nuevos y su contrato se verifica en
  `src/lib/ipc-contract.test.ts`.
- La pestaña nueva cambia los iconos de los 17 temas y los snapshots visuales.
  **Nota (2026-11-20):** la cifra es la de la decisión original; en su momento
  fueron 17 temas y hoy son 14 propios, tras retirar Yoru, Hanabi y Aizuri.
  La pestaña Listas tiene estilo propio en `manga` y en el rediseño de `space`
  como **Estudio**.

## Reflejo en el código

`src-tauri/src/playlists.rs`, `library_db.rs` (esquema), `lib.rs` (comandos),
`src/components/PlaylistsPanel.tsx`, `src/themes/themeIcons.ts`.

---

> **Actualización (2026-11-25):** las cifras de 14 temas de arriba corresponden
> al estado del 2026-11-20. El 2026-11-25 se sumaron `sakura`, `loto`, `ukiyo`,
> `vinilo` y `karesansui`, con Home y biblioteca de estructura propia, por lo que
> hoy son **19 temas propios**. Las cifras anteriores se conservan como parte del
> histórico de la decisión.

---

> **Actualización (2026-11-30):** el catálogo pasó de 19 a **21 temas propios**.
> Kawaii fue rediseñado como reproductor-tamagotchi y se sumaron dos temas nuevos:
> `arcade` (máquina de jugar con cartuchos) y `zine` (fanzine de recortes con
> tipografía gigante), ambos con Home y biblioteca propios. Las cifras anteriores
> se conservan como parte del histórico de la decisión.

> **Cambio del 2026-12-02:** el catálogo se redujo de 21 a **3 temos propios**: Kawaii, Kawaii Arcade y Zine Pastel. El resto de los temas y su CSS se eliminaron del código. Las referencias anteriores de este documento son históricas.
