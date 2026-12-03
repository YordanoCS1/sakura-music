import type { ThemeSkin } from '../../contrato';
import './kawaii.css';
import KawaiiHome from './Home';
import KawaiiLibrary from './Library';

const skin: ThemeSkin = {
  Home: KawaiiHome,
  Library: KawaiiLibrary,
};

export default skin;
