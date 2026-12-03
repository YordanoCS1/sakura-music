/** Registro de skins implementados como plugins, en vez de cadenas de `if`. */
import type { ThemeMode } from '../../types';
import type { ThemeSkin } from './contrato';
import arcade from './skins/arcade';
import kawaii from './skins/kawaii';
import zine from './skins/zine';
import './skins/_compartido';

export const SKINS: Partial<Record<ThemeMode, ThemeSkin>> = {
  kawaii,
  arcade,
  zine,
};

export function skinDe(tema: ThemeMode): ThemeSkin {
  return SKINS[tema] ?? kawaii;
}
