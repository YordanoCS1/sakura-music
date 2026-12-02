# 0019. Temas propios con identidad estructural

- **Estado:** Aceptada (2026-11-19); ampliada el 2026-11-20 con `manga` y con el rediseño de `space` como Estudio
- **Completa a:** ADR 0012 (temas múltiples)

## Contexto

Los primeros temas cambiaban sobre todo color y tipografía. Con doce temas
propios nuevos (Sumi-e, Byōbu, Shoji, Origami, Swiss, Sumi Ink, Moonlit, Ledger,
Shōnen, Fantasmas, Samurái y Kawaii), repetir la misma estructura con otra
paleta no era suficiente.

> Nota (2026-11-20): se sumó **Manga** (`manga`) como decimotercer tema propio
> con esta misma identidad estructural: `ThemeHome` de portada de
> revista, `ThemeLibrary` de páginas de viñetas, cabecera con glifo 漫 y
> transición `t-manga`, sobre papel `#fbfaf7`, tinta `#101010` y rojo
> `#d62828`. Las cifras "doce" de más abajo son las originales de la decisión;
> hoy son **14 propios**, tras retirar Yoru, Hanabi y Aizuri (variantes de
> paleta sin vistas estructurales propias) y rediseñar el ex genérico `space`
> como **Estudio**, con consola de mezcla, medidores VU, `data-skin="space"` y
> transición `t-estudio`.

## Decisión

Los 12 temas propios de la decisión original (hoy 13, ver nota arriba) renderizan
componentes exclusivos para Home, biblioteca, cabecera, Buscar, Cola, Ajustes,
diálogos y transiciones, además de iconos,
splash y panel “Ahora suena” propios. El atributo `data-theme` del HTML queda
fijo en `space` para no romper los selectores históricos; el tema elegido se
aplica con `data-skin={tema}` y la clase `tema-{tema}`. Los 4 temas genéricos
de la decisión original (`space`, `yoru`, `hanabi`, `aizuri`) conservaban
`LibraryTab` con sus 9 vistas; hoy ninguno lo es: `space` es Estudio, con
vistas propias y `data-skin="space"`, y `LibraryTab`/`ZenTopNav` sobreviven
sólo como fallback para temas importados.

El glifo del splash y el logo de la nav comparten
`view-transition-name: sakura-glifo`, así el arranque es un solo movimiento.

## Alternativas

- **Ampliar los selectores `[data-theme='space']`:** rompió `.app-shell` en
  intentos anteriores.
- **Un único componente con muchas variantes:** se volvía inmantenible con doce
  identidades visuales distintas.

## Consecuencias

- Nuevos temas requieren tocar varios componentes y actualizar snapshots.
- `content-visibility: auto` se activa sólo en bibliotecas propias de más de
  60 pistas, para no alterar las capturas de las vistas chicas.

## Reflejo en el código

`src/App.css` (bloque `data-skin='manga'`, `t-manga`), `ThemeHome.tsx`,
`ThemeLibrary.tsx`, `ThemeNav.tsx`, `src/themes/themeIcons.ts`, `index.html`,
`src/main.tsx`, más los snapshots `manga-home-win32.png`,
`manga-library-win32.png`, `space-home-win32.png` y `space-library-win32.png` de
`e2e/visuals.spec.ts` (el loop visual pasó de 7 a 8 temas).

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
