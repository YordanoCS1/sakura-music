import { describe, expect, it } from 'vitest';

// Guardián de accesibilidad: si alguien cambia una paleta y rompe WCAG AA
// para texto normal (4.5:1), este test lo descubre antes del release.

function luminancia(color: string): number {
  const hex = color.replace('#', '');
  const completo =
    hex.length === 3
      ? hex
          .split('')
          .map((c) => c + c)
          .join('')
      : hex;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(completo.slice(i, i + 2), 16) / 255);
  const lineal = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lineal(r) + 0.7152 * lineal(g) + 0.0722 * lineal(b);
}

function contraste(a: string, b: string): number {
  const la = luminancia(a);
  const lb = luminancia(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

const PAREJAS: { tema: string; fondo: string; texto: string; suave?: string }[] = [
  { tema: 'kawaii', fondo: '#fff7f0', texto: '#35293d', suave: '#6b5a70' },
  { tema: 'kawaii · LCD', fondo: '#1d1b2a', texto: '#8ff0c9' },
  { tema: 'arcade', fondo: '#2a1840', texto: '#fff4fa', suave: '#d9c4e8' },
  { tema: 'arcade · cian', fondo: '#1b0f2b', texto: '#4de8ff' },
  { tema: 'arcade · lima', fondo: '#2a1840', texto: '#d6ff5c' },
  { tema: 'zine', fondo: '#fffdf8', texto: '#14100f', suave: '#3d3835' },
  { tema: 'zine · rosa', fondo: '#ff2e88', texto: '#14100f' },
  { tema: 'zine · rosa sobre negro', fondo: '#14100f', texto: '#ff2e88' },
  { tema: 'zine · azul', fondo: '#2e5bff', texto: '#fff' },
];

describe('contraste de los 9 pares de los tres temas (WCAG AA)', () => {
  it('cada tema tiene su par de texto sobre superficie', () => {
    expect(PAREJAS).toHaveLength(9);
  });

  it.for(PAREJAS)('$tema: el texto principal supera 4.5:1', ({ tema, fondo, texto }) => {
    expect(contraste(fondo, texto), `${tema} texto principal`).toBeGreaterThanOrEqual(4.5);
  });

  it.for(PAREJAS.filter((p) => p.suave))(
    '$tema: el texto secundario supera 4.5:1',
    ({ tema, fondo, suave }) => {
      expect(contraste(fondo, suave!), `${tema} texto secundario`).toBeGreaterThanOrEqual(4.5);
    },
  );
});
