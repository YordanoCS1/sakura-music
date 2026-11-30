/** Utilidades para el control remoto local (sin servidor ni dependencias). */

/** Puerto del servidor HTTP del control remoto, igual al de `remote.rs`. */
export const PUERTO_REMOTO = 17342;

/**
 * Construye la URL que se muestra y se codifica en el QR. Si se pasa el PIN,
 * el servidor lo valida, abre una sesión y redirige a la interfaz.
 */
export function urlControlRemoto(ip: string | null | undefined, pin = ''): string {
  const destino = ip?.trim() || '127.0.0.1';
  const base = `http://${destino}:${PUERTO_REMOTO}`;
  return pin ? `${base}/?pin=${pin}` : base;
}

/**
 * Indica si la IP es de una red local privada (RFC 1918). El QR solo tiene
 * sentido con estas direcciones: con `127.0.0.1` el celular se abriría a sí
 * mismo y con una IP pública estaríamos exponiendo el control remoto.
 */
export function esIpRedLocal(ip: string | null | undefined): boolean {
  if (!ip) return false;
  const partes = ip.trim().split('.');
  if (partes.length !== 4) return false;
  const numeros = partes.map(Number);
  if (numeros.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return false;
  const [a, b] = numeros;
  if (a === 10) return true;
  if (a === 192 && b === 168) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  return false;
}
