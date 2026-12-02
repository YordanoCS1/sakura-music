import type { ThemeSkin } from '../../contrato';
import ArcadeLibraryHome from './Home';
import ArcadeLibraryLibrary from './Library';

const skin: ThemeSkin = {
  Home: ArcadeLibraryHome,
  Library: ArcadeLibraryLibrary,
};

export default skin;
