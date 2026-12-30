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
  { tema: 'herbario', fondo: '#dfe5d8', texto: '#16342c', suave: '#3f5446' },
  { tema: 'herbario · papel', fondo: '#f2f3e9', texto: '#16342c' },
  { tema: 'herbario · sello', fondo: '#8b2e2c', texto: '#f2f3e9' },
  { tema: 'dragon', fondo: '#111413', texto: '#f2ead8', suave: '#b8b09d' },
  { tema: 'dragon · oro', fondo: '#111413', texto: '#c9a227' },
  { tema: 'dragon · sello', fondo: '#c1272d', texto: '#f2ead8' },
  { tema: 'observatorio', fondo: '#0d1b2a', texto: '#e7edf2', suave: '#9fb6c9' },
  { tema: 'observatorio · latón', fondo: '#0d1b2a', texto: '#c8a45c' },
  { tema: 'tanabata', fondo: '#050a22', texto: '#e8f4ff', suave: '#a9c3dd' },
  { tema: 'tanabata · cian', fondo: '#050a22', texto: '#7fd7ff' },
  { tema: 'tanabata · rosa', fondo: '#0d1838', texto: '#ff9ec7' },
  { tema: 'kissaten', fondo: '#1a120d', texto: '#f3e7d3', suave: '#b9a48c' },
  { tema: 'kissaten · ámbar', fondo: '#1a120d', texto: '#e89c3c' },
  { tema: 'walkman', fondo: '#e8ecf2', texto: '#1b1f27', suave: '#5c6b7d' },
  { tema: 'walkman · acento', fondo: '#e8ecf2', texto: '#0f6e68' },
  { tema: 'dragon · cristal', fondo: '#14120f', texto: '#efe4cc' },
  { tema: 'dragon · cinabrio sobre papel', fondo: '#e9ddc2', texto: '#9c2e24' },
  { tema: 'dragon · foco y sello', fondo: '#0e0d0b', texto: '#ff9b8d' },
  { tema: 'tanabata · cristal', fondo: '#0d1838', texto: '#e8f4ff' },
  { tema: 'kissaten · hover', fondo: '#261a13', texto: '#f3e7d3' },
  { tema: 'kawaii · foco', fondo: '#fff7f0', texto: '#b5126a' },
  { tema: 'herbario · sello sobre papel', fondo: '#dfe5d8', texto: '#8b2e2c' },
  { tema: 'walkman · LCD', fondo: '#1b1f27', texto: '#159e95' },
];

describe('contraste de los 32 pares de los nueve temas (WCAG AA)', () => {
  it('cada tema tiene su par de texto sobre superficie', () => {
    expect(PAREJAS).toHaveLength(32);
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
