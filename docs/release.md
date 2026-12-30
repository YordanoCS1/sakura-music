# Procedimiento de versión

Esta guía deja registrado cómo numerar y documentar una versión de Sakura Music. La app es local-first y no tiene actualizador automático ni canal de firma: cada versión se distribuye por separado.

## 1. Preparar la versión

1. Seleccione un número `X.Y.Z` siguiendo [Semantic Versioning](https://semver.org/lang/es/).
2. Actualícelo en los tres sitios (deben coincidir):
   - `package.json` → `version`
   - `src-tauri/Cargo.toml` → `version`
   - `src-tauri/tauri.conf.json` → `version`
3. Mueva los cambios de `[Sin publicar]` a una sección `## [X.Y.Z] - AAAA-MM-DD` en [`CHANGELOG.md`](../CHANGELOG.md).
4. Corrija la tabla “Última revisión” de [`docs/README.md`](README.md) si cambió el comportamiento.

## 2. Verificaciones obligatorias

```powershell
npm ci
npm run check                                   # tipos, lint, formato, tests unitarios y build
npm run test:e2e                                # smokes sobre Vite con IPC simulado
cargo fmt --check --manifest-path src-tauri/Cargo.toml
cargo clippy --manifest-path src-tauri/Cargo.toml -- -D warnings
cargo test --manifest-path src-tauri/Cargo.toml
npm run audit                                   # informativo
```

El CI de GitHub ejecuta lo mismo en Windows, macOS y Linux. No publice si alguna comprobación falla.

## 3. Distribución

El repo no genera instaladores (`bundle.active` es `false` en `tauri.conf.json`). Hay dos formas de arrancar la app:

```powershell
npm run launcher          # compila bin/sakura-launcher.exe (lanzador nativo)
bin\sakura-launcher.exe   # abre el ejecutable compilado, sin Node ni npm
bin\sakura-launcher.exe --dev   # modo desarrollo (requiere Node y Rust)
```

El lanzador es un binario Rust sin dependencias (`launcher/`): busca `sakura-desktop.exe` junto a él, en una carpeta `app/` o en `src-tauri/target/release/`, y muestra un aviso en español si no lo encuentra o falla el arranque. No instala nada, no descarga nada, no tiene actualizador ni firma y no modifica el registro. Para que la ventana Tauri funcione se necesita el runtime WebView2, ya incluido en Windows 10 y 11.

Para compilar el ejecutable de la app y probar el arranque autónomo:

```powershell
npm run tauri build
```

Para desarrollar sin compilar el binario de producción:

```powershell
npm run tauri dev
```

Si en el futuro se decide retomar la distribución empaquetada, hay que volver a habilitar `bundle.active` y definir `bundle.targets`, además de decidir el canal de actualizaciones y su firma.

## Checklist rápido

- [ ] Versión coincidente en los 3 archivos.
- [ ] `CHANGELOG.md` con fecha real.
- [ ] `npm run check` y `npm run test:e2e` en verde.
- [ ] `cargo fmt --check`, `clippy -D warnings` y los tests Rust en verde.
- [ ] Tabla de documentación actualizada.

> **Cambio del 2026-12-02:** el catálogo se redujo de 21 a **3 temos propios**: Kawaii, Kawaii Arcade y Zine Pastel. El resto de los temas y su CSS se eliminaron del código. Las referencias anteriores de este documento son históricas.
