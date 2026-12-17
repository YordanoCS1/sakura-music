import { describe, expect, it } from 'vitest';
import type { ThemeMode } from '../../types';
import { SKINS, skinDe } from './registry';

describe('registro de skins', () => {
  const ids = [
    'arcade',
    'dragon',
    'herbario',
    'kawaii',
    'kissaten',
    'observatorio',
    'tanabata',
    'walkman',
    'zine',
  ];

  it('los temas registrados tienen Home y Library propias', () => {
    expect(Object.keys(SKINS).sort()).toEqual(ids);
    for (const id of ids) {
      const skin = skinDe(id as ThemeMode);
      expect(skin?.Home).toBeTypeOf('function');
      expect(skin?.Library).toBeTypeOf('function');
    }
  });

  it('cualquier id del catálogo resuelve a un skin', () => {
    for (const id of [
      'kawaii',
      'arcade',
      'zine',
      'herbario',
      'dragon',
      'observatorio',
      'kissaten',
      'walkman',
      'tanabata',
    ] as ThemeMode[]) {
      expect(skinDe(id)).toBe(SKINS[id]);
    }
  });
});
