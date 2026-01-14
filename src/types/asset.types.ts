export type AssetCategory = 'floor' | 'wall' | 'decoration';

export interface Asset {
  id: string;
  name: string;
  category: AssetCategory;
  imageUrl: string;
  thumbnailUrl?: string;
  width: number;  // In grid units
  height: number; // In grid units
  tags?: string[];
}

export interface AssetCatalog {
  version: string;
  assets: Asset[];
}
