import type { ThemeSkin } from '../../contrato';
import './zine.css';
import ZineHome from './Home';
import ZineLibrary from './Library';

const skin: ThemeSkin = {
  Home: ZineHome,
  Library: ZineLibrary,
};

export default skin;
