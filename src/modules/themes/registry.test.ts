import { describe, expect, it } from 'vitest';
import type { ThemeMode } from '../../types';
import { SKINS, skinDe } from './registry';

describe('registro de skins', () => {
  it('los tres temas migrados tienen Home y Library propias', () => {
    expect(Object.keys(SKINS).sort()).toEqual(['arcade', 'kawaii', 'zine']);
    for (const id of ['arcade', 'kawaii', 'zine']) {
      const skin = skinDe(id as ThemeMode);
      expect(skin?.Home).toBeTypeOf('function');
      expect(skin?.Library).toBeTypeOf('function');
    }
  });

  it('los temas todavía no migrados siguen en la fachada', () => {
    expect(skinDe('space')).toBeUndefined();
    expect(skinDe('sakura')).toBeUndefined();
  });
});
