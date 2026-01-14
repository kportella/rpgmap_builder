import type { SerializedMapState } from '../types';

/**
 * Export map to JSON string
 */
export const exportToJSON = (mapData: SerializedMapState): string => {
  return JSON.stringify(
    {
      version: '1.0',
      map: mapData,
    },
    null,
    2
  );
};

/**
 * Import map from JSON string
 */
export const importFromJSON = (jsonString: string): SerializedMapState => {
  try {
    const parsed = JSON.parse(jsonString);

    // Validate structure
    if (!parsed.map) {
      throw new Error('Invalid map file: missing "map" property');
    }

    const map = parsed.map;

    // Basic validation
    if (!map.id || !map.name || !map.gridSize || !map.tileSize || !Array.isArray(map.tiles)) {
      throw new Error('Invalid map file: missing required properties');
    }

    return map as SerializedMapState;
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error('Invalid JSON file');
    }
    throw error;
  }
};

/**
 * Download file to user's computer
 */
export const downloadFile = (content: string, filename: string, mimeType = 'application/json'): void => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Clean up
  URL.revokeObjectURL(url);
};

/**
 * Read file from user's computer
 */
export const readFile = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result === 'string') {
        resolve(result);
      } else {
        reject(new Error('Failed to read file as text'));
      }
    };

    reader.onerror = () => {
      reject(new Error('Error reading file'));
    };

    reader.readAsText(file);
  });
};

/**
 * Generate filename for map export
 */
export const generateMapFilename = (mapName: string): string => {
  const sanitized = mapName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
  const timestamp = new Date().toISOString().split('T')[0];
  return `map_${sanitized}_${timestamp}.json`;
};

/**
 * Validate file type
 */
export const isValidFileType = (file: File, allowedTypes: string[]): boolean => {
  return allowedTypes.some((type) => file.type === type || file.name.endsWith(type));
};
