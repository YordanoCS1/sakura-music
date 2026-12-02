import { flushSync } from 'react-dom';

/** Nombre compartido por la carátula de la lista y la del reproductor. */
export const NOMBRE_CARATULA = 'sakura-caratula';

/**
 * Conecta la portada elegida en la biblioteca con la carátula del reproductor.
 *
 * El nombre `view-transition-name` se asigna a un solo elemento antes y a un
 * solo elemento después; los dos se limpian al terminar para que la siguiente
 * transición no encuentre nombres duplicados. Si el navegador no soporta la
 * API o el usuario prefiere menos movimiento, el cambio ocurre sin animación.
 */
export function usarTransicionCaratula() {
  return (tarjeta: HTMLElement, portada: HTMLElement | null, reproducir: () => void) => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!document.startViewTransition || reduceMotion || !portada) {
      reproducir();
      return;
    }

    // Una transición anterior pudo quedar colgada: nos aseguramos de que el
    // reproductor no arrastre el mismo nombre.
    document.querySelectorAll<HTMLElement>('.npr-cover').forEach((cover) => {
      cover.style.viewTransitionName = '';
    });

    portada.style.viewTransitionName = NOMBRE_CARATULA;
    document.documentElement.classList.add('caratula-en-transicion');
    // La animación de entrada ligada al scroll se congela en el snapshot.
    const animacionPrevia = tarjeta.style.animation;
    tarjeta.style.animation = 'none';

    const transicion = document.startViewTransition(() => {
      // React actualiza el estado de forma asíncrona; flushSync garantiza que
      // el reproductor ya esté en el DOM cuando se capture el nuevo estado.
      flushSync(reproducir);
      // La biblioteca permanece visible: soltamos el nombre de la tarjeta
      // antes de la captura nueva para que sólo quede el del reproductor.
      portada.style.viewTransitionName = '';
      const destino = document.querySelector<HTMLElement>('.npr-cover');
      if (destino) destino.style.viewTransitionName = NOMBRE_CARATULA;
    });

    transicion.finished.finally(() => {
      portada.style.viewTransitionName = '';
      tarjeta.style.animation = animacionPrevia;
      document.documentElement.classList.remove('caratula-en-transicion');
      document.querySelectorAll<HTMLElement>('.npr-cover').forEach((cover) => {
        cover.style.viewTransitionName = '';
      });
    });
  };
}
