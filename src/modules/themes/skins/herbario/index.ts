import type { ThemeSkin } from '../../contrato';
import './herbario.css';
import HerbarioHome from './Home';
import HerbarioLibrary from './Library';

const skin: ThemeSkin = {
  Home: HerbarioHome,
  Library: HerbarioLibrary,
};

export default skin;
