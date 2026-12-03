import type { ThemeSkin } from '../../contrato';
import './arcade.css';
import ArcadeHome from './Home';
import ArcadeLibrary from './Library';

const skin: ThemeSkin = {
  Home: ArcadeHome,
  Library: ArcadeLibrary,
};

export default skin;
