import type { MouseEvent } from 'react';
import { ChevronLeft, Folder, FolderOpen, Layers, Pencil, Trash2 } from 'lucide-react';
import type { FolderExplorerData, ScannedTrack, ThemeMode } from '../types';
import EmptyState from './EmptyState';
import { skinDe } from '../modules/themes/registry';

export interface ThemeLibraryProps {
  theme: ThemeMode;
  tracks: ScannedTrack[];
  favorites: string[];
  activeTrack: ScannedTrack | null;
  isPlaying: boolean;
  getCoverSrc: (coverUrl: string | null) => string;
  currentFolderNav: string[];
  folderExplorerData: FolderExplorerData;
  onPlayTrack: (track: ScannedTrack) => void;
  onPresentTrack?: (track: ScannedTrack) => void;
  onToggleFavorite: (id: string, e: MouseEvent) => void;
  onOpenFolderDialog: () => void;
  onScanFolder: (folder: string) => void;
  onNavigateUp: () => void;
  onNavigateToBreadcrumb: (index: number) => void;
  onNavigateIntoFolder: (name: string) => void;
  onShowAll: () => void;
  onOpenEdit: (track: ScannedTrack) => void;
  onRequestDelete: (track: ScannedTrack) => void;
  onOpenBatch: () => void;
  onTogglePlay?: () => void;
  onPrevious?: () => void;
  onStop?: () => void;
}

/** Biblioteca propia de los temas orientalistas: no usa las 9 vistas genéricas. */
export default function ThemeLibrary({
  theme,
  tracks,
  favorites,
  activeTrack,
  getCoverSrc,
  currentFolderNav,
  folderExplorerData,
  onPlayTrack,
  onPresentTrack,
  onToggleFavorite,
  onOpenFolderDialog,
  onScanFolder,
  onNavigateUp,
  onNavigateToBreadcrumb,
  onNavigateIntoFolder,
  onShowAll,
  onOpenEdit,
  onRequestDelete,
  onOpenBatch,
}: ThemeLibraryProps) {
  // El hook de carpetas ya calcula las pistas de cada nivel. `filteredTracks`
  // no filtra por carpeta cuando la vista es "folders", así que en los temas
  // propios usamos directamente el resultado del explorador.
  const vistaTracks = currentFolderNav.length > 0 ? folderExplorerData.directTracks : tracks;

  // Navegación por carpetas, compartida en lógica pero con estampa propia.
  const navCarpetas = (
    <div className="theme-library-nav">
      <button
        type="button"
        onClick={onShowAll}
        className={currentFolderNav.length === 0 ? 'is-active' : ''}
      >
        Todas juntas
      </button>
      <button
        type="button"
        onClick={onNavigateUp}
        disabled={currentFolderNav.length === 0}
        aria-label="Subir un nivel"
      >
        <ChevronLeft className="w-3.5 h-3.5" />
      </button>
      <button type="button" onClick={onOpenFolderDialog}>
        <FolderOpen className="w-3.5 h-3.5" /> Elegir carpeta
      </button>
      <button type="button" onClick={onOpenBatch} disabled={vistaTracks.length === 0}>
        <Layers className="w-3.5 h-3.5" /> Edición en lote
      </button>
      {currentFolderNav.map((parte, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onNavigateToBreadcrumb(i)}
          className={i === currentFolderNav.length - 1 ? 'is-active' : ''}
        >
          {parte}
        </button>
      ))}
    </div>
  );

  const total = vistaTracks.length;

  const etiquetasCarpetas: Partial<Record<ThemeMode, string>> = {
    kawaii: 'Criaturas',
    arcade: 'Cartuchos',
    zine: 'Recortes',
  };

  const subcarpetas = folderExplorerData.subfolders.slice(0, 12);
  const selectorCarpetas = subcarpetas.length > 0 && (
    <div className={`theme-folders tema-${theme}`}>
      <span className="theme-folders-label">{etiquetasCarpetas[theme] ?? 'Carpetas'}</span>
      {subcarpetas.map((carpeta) => (
        <button
          key={carpeta.relativePath}
          type="button"
          onClick={() => onNavigateIntoFolder(carpeta.name)}
        >
          <Folder className="w-3.5 h-3.5" />
          {carpeta.name}
          <small>{carpeta.trackCount}</small>
        </button>
      ))}
    </div>
  );

  const vacio = (
    <EmptyState
      titulo="Aún no hay piezas"
      descripcion="Seleccione una carpeta o escanee la biblioteca para indexar sus títulos, artistas y portadas."
      accion={
        <div className="theme-empty-actions">
          <button type="button" onClick={onOpenFolderDialog} className="cta">
            Elegir carpeta
          </button>
          {folderExplorerData.currentPathStr && (
            <button
              type="button"
              onClick={() => onScanFolder(folderExplorerData.currentPathStr)}
              className="cta"
            >
              Escanear esta carpeta
            </button>
          )}
        </div>
      }
    />
  );

  const acciones = (track: ScannedTrack) => (
    <div className="theme-row-actions">
      <button
        type="button"
        onClick={(e) => onToggleFavorite(track.id, e)}
        aria-label="Favorito"
        className={favorites.includes(track.id) ? 'is-fav' : ''}
      >
        ♡
      </button>
      <button type="button" onClick={() => onOpenEdit(track)} aria-label="Editar metadatos">
        <Pencil className="w-3.5 h-3.5" />
      </button>
      <button type="button" onClick={() => onRequestDelete(track)} aria-label="Eliminar canción">
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );

  const portadaDe = (track: ScannedTrack) =>
    track.cover_url ? (
      <img src={getCoverSrc(track.cover_url)} alt="" width={160} height={160} loading="lazy" />
    ) : (
      <span aria-hidden="true">桜</span>
    );

  const Library = skinDe(theme).Library;
  return (
    <Library
      vistaTracks={vistaTracks}
      total={total}
      activeTrack={activeTrack}
      getCoverSrc={getCoverSrc}
      navCarpetas={navCarpetas}
      selectorCarpetas={selectorCarpetas}
      vacio={vacio}
      acciones={acciones}
      portadaDe={portadaDe}
      onPlayTrack={onPlayTrack}
      onPresentTrack={onPresentTrack}
    />
  );
}
