import type { ThemeSkin } from '../../contrato';
import './observatorio.css';
import ObservatorioHome from './Home';
import ObservatorioLibrary from './Library';

const skin: ThemeSkin = {
  Home: ObservatorioHome,
  Library: ObservatorioLibrary,
};

export default skin;
