import { create } from 'zustand';
import type { EditorState, Tool, Layer, Asset } from '../types';

interface EditorStore extends EditorState {
  // Actions
  selectAsset: (asset: Asset | null) => void;
  setTool: (tool: Tool) => void;
  selectTile: (tileId: string, multi?: boolean) => void;
  clearSelection: () => void;
  setZoom: (zoom: number) => void;
  panViewport: (dx: number, dy: number) => void;
  setViewportOffset: (x: number, y: number) => void;
  setActiveLayer: (layer: Layer | 'all') => void;
  toggleGrid: () => void;
}

export const useEditorStore = create<EditorStore>((set) => ({
  // Initial state
  selectedAsset: null,
  selectedTool: 'place',
  selectedTiles: [],
  viewportOffset: { x: 0, y: 0 },
  zoom: 1.0,
  showGrid: true,
  activeLayer: 'floor',

  // Actions
  selectAsset: (asset) => {
    set({ selectedAsset: asset });
  },

  setTool: (tool) => {
    set({ selectedTool: tool });
  },

  selectTile: (tileId, multi = false) => {
    set((state) => {
      if (multi) {
        // Toggle tile in selection
        const isSelected = state.selectedTiles.includes(tileId);
        return {
          selectedTiles: isSelected
            ? state.selectedTiles.filter((id) => id !== tileId)
            : [...state.selectedTiles, tileId],
        };
      } else {
        // Replace selection with single tile
        return { selectedTiles: [tileId] };
      }
    });
  },

  clearSelection: () => {
    set({ selectedTiles: [] });
  },

  setZoom: (zoom) => {
    // Clamp zoom to reasonable limits
    const MIN_ZOOM = 0.1;
    const MAX_ZOOM = 3.0;
    const clampedZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom));
    set({ zoom: clampedZoom });
  },

  panViewport: (dx, dy) => {
    set((state) => ({
      viewportOffset: {
        x: state.viewportOffset.x + dx,
        y: state.viewportOffset.y + dy,
      },
    }));
  },

  setViewportOffset: (x, y) => {
    set({ viewportOffset: { x, y } });
  },

  setActiveLayer: (layer) => {
    set({ activeLayer: layer });
  },

  toggleGrid: () => {
    set((state) => ({ showGrid: !state.showGrid }));
  },
}));
