//! Lanzador nativo de Sakura Music para Windows.
//! Busca el ejecutable compilado de la app y lo inicia sin requerir Node ni npm.
//! No instala nada, no descarga nada y no modifica el registro.

use std::env;
use std::path::{Path, PathBuf};
use std::process::{Command, Stdio};

#[cfg(windows)]
#[link(name = "user32")]
extern "system" {
    fn MessageBoxW(
        hwnd: *mut std::ffi::c_void,
        texto: *const u16,
        titulo: *const u16,
        tipo: u32,
    ) -> i32;
}

#[cfg(windows)]
fn avisar(mensaje: &str) {
    let texto: Vec<u16> = mensaje.encode_utf16().chain(std::iter::once(0)).collect();
    let titulo: Vec<u16> = "Sakura Music"
        .encode_utf16()
        .chain(std::iter::once(0))
        .collect();
    unsafe {
        MessageBoxW(std::ptr::null_mut(), texto.as_ptr(), titulo.as_ptr(), 0x10);
    }
}

#[cfg(not(windows))]
fn avisar(mensaje: &str) {
    eprintln!("Sakura Music: {mensaje}");
}

/// Rutas candidatas del ejecutable, en orden de preferencia.
fn candidatos(base: &Path) -> Vec<PathBuf> {
    vec![
        base.join("sakura-desktop.exe"),
        base.join("app").join("sakura-desktop.exe"),
        base.join("..")
            .join("src-tauri")
            .join("target")
            .join("release")
            .join("sakura-desktop.exe"),
        base.join("src-tauri")
            .join("target")
            .join("release")
            .join("sakura-desktop.exe"),
    ]
}

fn encontrar_app(base: &Path) -> Option<PathBuf> {
    candidatos(base).into_iter().find(|ruta| ruta.is_file())
}

fn main() {
    let base = env::current_exe()
        .ok()
        .and_then(|ruta| ruta.parent().map(Path::to_path_buf))
        .unwrap_or_else(|| PathBuf::from("."));

    let dev = env::args().any(|arg| arg == "--dev");

    let resultado = if dev {
        // Modo desarrollo: requiere Node y el toolchain, pero comparte el mismo lanzador.
        let raiz = base
            .join("..")
            .join("..")
            .join("package.json")
            .is_file()
            .then(|| base.join("..").join(".."))
            .or_else(|| {
                base.join("..")
                    .join("package.json")
                    .is_file()
                    .then(|| base.join(".."))
            })
            .unwrap_or_else(|| base.join(".."));
        Command::new("npm.cmd")
            .args(["run", "tauri", "dev"])
            .current_dir(raiz)
            .status()
            .map(|_| ())
    } else {
        match encontrar_app(&base) {
            Some(app) => {
                let directorio = app.parent().unwrap_or(&base).to_path_buf();
                Command::new(&app)
                    .current_dir(directorio)
                    .stdout(Stdio::null())
                    .stderr(Stdio::null())
                    .status()
                    .map(|_| ())
            }
            None => {
                avisar(
                    "No se encontro sakura-desktop.exe.\n\nCompila la app con: npm run tauri build",
                );
                return;
            }
        }
    };

    if let Err(error) = resultado {
        avisar(&format!("No se pudo iniciar Sakura Music:\n{error}"));
    }
}
