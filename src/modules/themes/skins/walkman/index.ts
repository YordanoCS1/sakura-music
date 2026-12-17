import './walkman.css';
import type { ThemeSkin } from '../../contrato';
import WalkmanHome from './Home';
import WalkmanLibrary from './Library';

const walkman: ThemeSkin = {
  Home: WalkmanHome,
  Library: WalkmanLibrary,
};

export default walkman;
