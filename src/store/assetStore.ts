import { create } from 'zustand';
import type { Asset, AssetCatalog, AssetCategory } from '../types';
import { CONFIG } from '../constants';

interface AssetStore {
  assets: Asset[];
  loadedImages: Map<string, HTMLImageElement>;
  isLoading: boolean;
  error: string | null;

  // Actions
  loadAssets: () => Promise<void>;
  getAssetById: (id: string) => Asset | undefined;
  getAssetsByCategory: (category: AssetCategory) => Asset[];
  preloadImage: (url: string) => Promise<HTMLImageElement>;
}

export const useAssetStore = create<AssetStore>((set, get) => ({
  assets: [],
  loadedImages: new Map(),
  isLoading: false,
  error: null,

  loadAssets: async () => {
    set({ isLoading: true, error: null });

    try {
      const response = await fetch(CONFIG.ASSET_CATALOG_URL);

      if (!response.ok) {
        throw new Error(`Failed to load asset catalog: ${response.statusText}`);
      }

      const catalog: AssetCatalog = await response.json();

      set({
        assets: catalog.assets,
        isLoading: false,
      });

      // Preload all thumbnails in the background
      catalog.assets.forEach((asset) => {
        const url = asset.thumbnailUrl || asset.imageUrl;
        get().preloadImage(url).catch((err) => {
          console.warn(`Failed to preload image: ${url}`, err);
        });
      });

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      set({
        error: errorMessage,
        isLoading: false,
      });
      console.error('Error loading assets:', error);
    }
  },

  getAssetById: (id: string) => {
    return get().assets.find((asset) => asset.id === id);
  },

  getAssetsByCategory: (category: AssetCategory) => {
    return get().assets.filter((asset) => asset.category === category);
  },

  preloadImage: async (url: string) => {
    const state = get();

    // Check if already loaded
    const cached = state.loadedImages.get(url);
    if (cached) {
      return cached;
    }

    return new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();

      img.onload = () => {
        set((state) => {
          const newLoadedImages = new Map(state.loadedImages);
          newLoadedImages.set(url, img);
          return { loadedImages: newLoadedImages };
        });
        resolve(img);
      };

      img.onerror = () => {
        reject(new Error(`Failed to load image: ${url}`));
      };

      img.src = url;
    });
  },
}));
