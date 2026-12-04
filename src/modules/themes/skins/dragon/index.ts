import type { ThemeSkin } from '../../contrato';
import './dragon.css';
import DragonHome from './Home';
import DragonLibrary from './Library';

const skin: ThemeSkin = {
  Home: DragonHome,
  Library: DragonLibrary,
};

export default skin;
