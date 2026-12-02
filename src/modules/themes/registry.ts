/** Registro de skins implementados como plugins, en vez de cadenas de `if`. */
import type { ThemeMode } from '../../types';
import type { ThemeSkin } from './contrato';
import arcade from './skins/arcade';
import kawaii from './skins/kawaii';
import zine from './skins/zine';

export const SKINS: Partial<Record<ThemeMode, ThemeSkin>> = {
  kawaii,
  arcade,
  zine,
};

export function skinDe(tema: ThemeMode): ThemeSkin | undefined {
  return SKINS[tema];
}
