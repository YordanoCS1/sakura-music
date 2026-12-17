/** Registro de skins implementados como plugins, en vez de cadenas de `if`. */
import type { ThemeMode } from '../../types';
import type { ThemeSkin } from './contrato';
import arcade from './skins/arcade';
import kawaii from './skins/kawaii';
import zine from './skins/zine';
import herbario from './skins/herbario';
import skin_Dragon from './skins/dragon';
import skin_Observatorio from './skins/observatorio';
import kissaten from './skins/kissaten';
import walkman from './skins/walkman';
import tanabata from './skins/tanabata';
import './skins/_compartido';

export const SKINS: Partial<Record<ThemeMode, ThemeSkin>> = {
  kawaii,
  arcade,
  zine,
  herbario,
  dragon: skin_Dragon,
  observatorio: skin_Observatorio,
  kissaten,
  walkman,
  tanabata,
};

export function skinDe(tema: ThemeMode): ThemeSkin {
  return SKINS[tema] ?? kawaii;
}
