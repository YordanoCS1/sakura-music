import './kissaten.css';
import type { ThemeSkin } from '../../contrato';
import KissatenHome from './Home';
import KissatenLibrary from './Library';

const kissaten: ThemeSkin = {
  Home: KissatenHome,
  Library: KissatenLibrary,
};

export default kissaten;
