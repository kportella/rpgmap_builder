# RPG Map Builder - Implementation Roadmap

## Project Overview

A tile-based RPG map builder application where users can create custom maps using provided assets (floors, walls, decorations). Built with React, TypeScript, and HTML Canvas for high performance.

## Technical Stack

- **Framework**: React 19 + TypeScript
- **Canvas Rendering**: Konva.js + React-Konva
- **State Management**: Zustand
- **Build Tool**: Vite
- **Grid System**: Square tile-based (64x64px default)

## Core Features

1. **Basic Tile Operations**: Place, move, delete tiles on a grid
2. **Asset Management**: Categorized assets (floors, walls, decorations)
3. **Layer System**: Three layers for proper rendering order
4. **Map Persistence**: Save/load maps as JSON
5. **Viewport Controls**: Pan and zoom the canvas
6. **Tool Selection**: Sidebar palette with click-to-place interaction

---

## Implementation Phases

### Phase 1: Project Setup & Dependencies
**Goal**: Install dependencies and set up project structure

**Tasks**:
1. Install required packages:
   ```bash
   npm install konva react-konva zustand
   npm install -D @types/node
   ```

2. Create directory structure:
   ```
   src/
   ├── components/
   │   ├── MapCanvas/
   │   ├── Sidebar/
   │   └── Toolbar/
   ├── hooks/
   ├── store/
   ├── types/
   ├── utils/
   └── constants/

   public/
   └── assets/
       └── tiles/
           ├── floors/
           ├── walls/
           └── decorations/
   ```

3. Create placeholder sample assets (simple colored squares for testing)

**Critical Files**:
- `package.json` - Dependencies
- Project directory structure

**Verification**:
- Run `npm install` successfully
- All directories created
- Sample assets in place

---

### Phase 2: Type Definitions & Core Data Structures
**Goal**: Define TypeScript interfaces and data models

**Tasks**:
1. Create `src/types/map.types.ts`:
   - `Tile` interface (id, position, assetId, layer, rotation)
   - `MapState` interface (grid dimensions, tiles Map, metadata)
   - `Layer` type (`'floor' | 'wall' | 'decoration'`)

2. Create `src/types/asset.types.ts`:
   - `Asset` interface (id, name, category, imageUrl, dimensions)
   - `AssetCategory` type

3. Create `src/types/editor.types.ts`:
   - `EditorState` interface (selected tool/asset, viewport, zoom)
   - `Tool` type (`'place' | 'move' | 'delete' | 'select'`)

4. Create `src/constants/config.ts`:
   - Default tile size (64px)
   - Grid dimensions (50x50)
   - Zoom limits, grid styling constants
   - Layer and tool definitions

**Critical Files**:
- `/home/kaue/Documentos/projects/rpgmap_builder/src/types/map.types.ts`
- `/home/kaue/Documentos/projects/rpgmap_builder/src/types/asset.types.ts`
- `/home/kaue/Documentos/projects/rpgmap_builder/src/types/editor.types.ts`
- `/home/kaue/Documentos/projects/rpgmap_builder/src/constants/config.ts`

**Verification**:
- TypeScript compiles without errors
- All types exported correctly

---

### Phase 3: Zustand State Stores
**Goal**: Implement state management for map data, editor UI, and assets

**Tasks**:
1. Create `src/store/mapStore.ts`:
   - Map state (tiles Map, grid size)
   - Actions: `addTile()`, `removeTile()`, `updateTile()`, `getTileAt()`, `clearMap()`, `loadMap()`, `exportMap()`
   - Use `Map<string, Tile>` with composite key `${x},${y},${layer}`

2. Create `src/store/editorStore.ts`:
   - Editor UI state (selected asset, tool, viewport, zoom)
   - Actions: `selectAsset()`, `setTool()`, `setZoom()`, `panViewport()`, `setActiveLayer()`

3. Create `src/store/assetStore.ts`:
   - Asset catalog and loaded images cache
   - Actions: `loadAssets()`, `getAssetById()`, `getAssetsByCategory()`, `preloadImage()`

4. Create `src/hooks/useMapStore.ts`, `useEditorStore.ts`, `useAssetStore.ts` for easy import

**Critical Files**:
- `/home/kaue/Documentos/projects/rpgmap_builder/src/store/mapStore.ts`
- `/home/kaue/Documentos/projects/rpgmap_builder/src/store/editorStore.ts`
- `/home/kaue/Documentos/projects/rpgmap_builder/src/store/assetStore.ts`

**Verification**:
- All stores initialize correctly
- Actions update state properly
- No TypeScript errors

---

### Phase 4: Utility Functions
**Goal**: Create helper functions for grid calculations and file operations

**Tasks**:
1. Create `src/utils/gridUtils.ts`:
   - `gridToPixel()` - Convert grid coordinates to pixel coordinates
   - `pixelToGrid()` - Convert pixel coordinates to grid coordinates
   - `getTileKey()` - Generate composite key for tile lookup
   - `isValidGridPosition()` - Validate grid bounds

2. Create `src/utils/tileUtils.ts`:
   - `createTile()` - Factory function for new tiles
   - `canPlaceTile()` - Check if tile placement is valid
   - `getTilesInRect()` - Get all tiles within a rectangle (for viewport culling)

3. Create `src/utils/fileUtils.ts`:
   - `exportToJSON()` - Serialize map to JSON string
   - `importFromJSON()` - Parse JSON and validate structure
   - `downloadFile()` - Trigger browser download
   - `readFile()` - Read uploaded file

4. Create `src/utils/assetLoader.ts`:
   - `loadImage()` - Load image and return HTMLImageElement
   - `preloadImages()` - Batch preload multiple images
   - `loadAssetCatalog()` - Fetch and parse catalog.json

**Critical Files**:
- `/home/kaue/Documentos/projects/rpgmap_builder/src/utils/gridUtils.ts`
- `/home/kaue/Documentos/projects/rpgmap_builder/src/utils/tileUtils.ts`
- `/home/kaue/Documentos/projects/rpgmap_builder/src/utils/fileUtils.ts`
- `/home/kaue/Documentos/projects/rpgmap_builder/src/utils/assetLoader.ts`

**Verification**:
- Unit tests for coordinate conversion
- Grid calculations are accurate
- File import/export works with sample data

---

### Phase 5: Asset System
**Goal**: Set up asset catalog and loading system

**Tasks**:
1. Create `public/assets/catalog.json`:
   - Define asset manifest structure
   - Add sample assets (at least 2-3 per category)
   - Include metadata (id, name, category, imageUrl, dimensions, tags)

2. Create sample asset images:
   - Simple colored squares for testing (64x64px)
   - Floors: stone, wood, grass
   - Walls: stone wall, wood wall, brick wall
   - Decorations: chair, table, chest

3. Implement asset loading in `assetStore`:
   - Fetch catalog.json on app startup
   - Parse and store asset definitions
   - Preload thumbnail images

4. Create `src/hooks/useAssetLoader.ts`:
   - Hook to load and cache assets
   - Return loading state and error handling

**Critical Files**:
- `/home/kaue/Documentos/projects/rpgmap_builder/public/assets/catalog.json`
- `/home/kaue/Documentos/projects/rpgmap_builder/public/assets/tiles/` (sample images)
- Asset store with loading logic

**Verification**:
- Catalog loads on app startup
- Sample images display correctly
- Asset categories organize properly

---

### Phase 6: Canvas Components - Grid & Basic Rendering
**Goal**: Set up Konva canvas with grid rendering

**Tasks**:
1. Create `src/components/MapCanvas/MapCanvas.tsx`:
   - Konva `Stage` wrapper component
   - Handle canvas size (responsive to container)
   - Set up viewport transformation (pan/zoom)
   - Handle mouse events (click, drag, wheel)

2. Create `src/components/MapCanvas/GridLayer.tsx`:
   - Render grid lines using Konva `Line` components
   - Make grid visibility toggleable
   - Style with configurable color/opacity
   - Only render visible grid lines (viewport culling)

3. Update `src/App.tsx`:
   - Import MapCanvas
   - Set up basic layout (full screen canvas for now)
   - Connect to Zustand stores

**Critical Files**:
- `/home/kaue/Documentos/projects/rpgmap_builder/src/components/MapCanvas/MapCanvas.tsx`
- `/home/kaue/Documentos/projects/rpgmap_builder/src/components/MapCanvas/GridLayer.tsx`
- `/home/kaue/Documentos/projects/rpgmap_builder/src/App.tsx`

**Verification**:
- Canvas renders and fills viewport
- Grid displays correctly
- Grid can be toggled on/off
- No performance issues with 50x50 grid

---

### Phase 7: Canvas Components - Tile Rendering
**Goal**: Render tiles on the canvas

**Tasks**:
1. Create `src/components/MapCanvas/TileSprite.tsx`:
   - Render individual tile using Konva `Image`
   - Load image from asset store cache
   - Position using grid-to-pixel conversion
   - Handle tile hover effects
   - Handle tile selection

2. Create `src/components/MapCanvas/TileLayer.tsx`:
   - Render all tiles for a specific layer (floor/wall/decoration)
   - Group tiles in Konva `Layer`
   - Implement viewport culling (only render visible tiles)
   - Use React.memo for performance

3. Update `MapCanvas.tsx`:
   - Add TileLayer components for each layer
   - Ensure proper layer ordering (floor → wall → decoration)
   - Connect to map store for tile data

**Critical Files**:
- `/home/kaue/Documentos/projects/rpgmap_builder/src/components/MapCanvas/TileSprite.tsx`
- `/home/kaue/Documentos/projects/rpgmap_builder/src/components/MapCanvas/TileLayer.tsx`
- Updated MapCanvas.tsx

**Verification**:
- Tiles render at correct grid positions
- Layers render in correct order
- Hover effects work
- Performance good with 100+ tiles

---

### Phase 8: Viewport Controls
**Goal**: Implement pan and zoom functionality

**Tasks**:
1. Create `src/components/MapCanvas/MapControls.tsx`:
   - Zoom controls (+/- buttons)
   - Reset zoom button
   - Display current zoom level
   - Pan controls (optional - can use mouse drag)

2. Update `MapCanvas.tsx`:
   - Implement mouse wheel zoom
   - Implement middle-click or space+drag for panning
   - Update Konva Stage scale and position
   - Store viewport state in editorStore
   - Clamp zoom to min/max values

3. Create `src/hooks/useGridCalculations.ts`:
   - Hook for grid-to-pixel with viewport transform
   - Calculate visible tile range
   - Helper for mouse position to grid position

**Critical Files**:
- `/home/kaue/Documentos/projects/rpgmap_builder/src/components/MapCanvas/MapControls.tsx`
- Updated MapCanvas.tsx with pan/zoom
- `/home/kaue/Documentos/projects/rpgmap_builder/src/hooks/useGridCalculations.ts`

**Verification**:
- Mouse wheel zooms in/out smoothly
- Pan works with mouse drag
- Zoom clamped to reasonable limits
- Grid calculations accurate at all zoom levels

---

### Phase 9: Sidebar - Asset Palette
**Goal**: Create asset selection UI

**Tasks**:
1. Create `src/components/Sidebar/Sidebar.tsx`:
   - Main sidebar container
   - Fixed width (e.g., 250px)
   - Scrollable content area
   - Basic styling

2. Create `src/components/Sidebar/AssetThumbnail.tsx`:
   - Display asset thumbnail image
   - Show asset name on hover
   - Highlight when selected
   - Click to select asset

3. Create `src/components/Sidebar/AssetCategory.tsx`:
   - Collapsible category section (Floors, Walls, Decorations)
   - Display thumbnails in grid layout
   - Filter assets by category
   - Show category icons/labels

4. Create `src/components/Sidebar/AssetPalette.tsx`:
   - Container for all asset categories
   - Load assets from asset store
   - Handle asset selection (update editorStore)

5. Update `src/App.tsx`:
   - Add Sidebar alongside MapCanvas
   - Create two-column layout (sidebar + canvas)

**Critical Files**:
- `/home/kaue/Documentos/projects/rpgmap_builder/src/components/Sidebar/Sidebar.tsx`
- `/home/kaue/Documentos/projects/rpgmap_builder/src/components/Sidebar/AssetPalette.tsx`
- `/home/kaue/Documentos/projects/rpgmap_builder/src/components/Sidebar/AssetCategory.tsx`
- `/home/kaue/Documentos/projects/rpgmap_builder/src/components/Sidebar/AssetThumbnail.tsx`
- Updated App.tsx with layout

**Verification**:
- Sidebar displays all assets
- Categories can expand/collapse
- Clicking asset selects it
- Selected asset highlighted
- Layout responsive

---

### Phase 10: Sidebar - Tool Panel
**Goal**: Create tool selection UI

**Tasks**:
1. Create `src/components/Sidebar/ToolPanel.tsx`:
   - Display available tools (Place, Move, Delete, Select)
   - Show tool icons/labels
   - Highlight active tool
   - Click to switch tools
   - Keyboard shortcuts (optional)

2. Update `Sidebar.tsx`:
   - Add ToolPanel above AssetPalette
   - Style consistently

3. Connect to editorStore:
   - Read current tool
   - Update tool on selection
   - Default to "Place" tool

**Critical Files**:
- `/home/kaue/Documentos/projects/rpgmap_builder/src/components/Sidebar/ToolPanel.tsx`
- Updated Sidebar.tsx

**Verification**:
- All tools display
- Tool selection works
- Active tool highlighted
- State persists

---

### Phase 11: Tile Operations - Place Tiles
**Goal**: Implement tile placement functionality

**Tasks**:
1. Create `src/hooks/useTileOperations.ts`:
   - `placeTile()` - Add tile to map store
   - `removeTile()` - Remove tile from map store
   - `moveTile()` - Update tile position
   - Validation logic (can't place on occupied space in same layer)

2. Update `MapCanvas.tsx`:
   - Handle canvas click events
   - Convert mouse position to grid coordinates
   - When "Place" tool active and asset selected:
     - Check if position valid
     - Create new tile
     - Call `placeTile()`
   - Provide visual feedback (ghost tile preview)

3. Update `TileSprite.tsx`:
   - Add opacity for ghost preview
   - Show preview at mouse cursor

**Critical Files**:
- `/home/kaue/Documentos/projects/rpgmap_builder/src/hooks/useTileOperations.ts`
- Updated MapCanvas.tsx with click handling
- Updated TileSprite.tsx

**Verification**:
- Can select asset and click to place
- Tiles appear at correct grid position
- Can't place tile on occupied space (same layer)
- Ghost preview shows before placement
- Multiple tiles can be placed

---

### Phase 12: Tile Operations - Delete & Move Tiles
**Goal**: Implement delete and move functionality

**Tasks**:
1. **Delete Tool**:
   - Update `MapCanvas.tsx` click handler
   - When "Delete" tool active:
     - Find tile at clicked position
     - Call `removeTile()`
   - Visual feedback (highlight tile on hover)

2. **Move Tool** (Drag & Drop):
   - Update `TileSprite.tsx`:
     - Make tiles draggable when "Move" tool active
     - Handle drag start/end events
     - Snap to grid on drag end
     - Update position in map store
   - Add drag preview/ghost image
   - Validate new position

3. **Selection Highlight**:
   - Show selection border around hovered tile
   - Different colors for different tools (green=place, red=delete, blue=move)

**Critical Files**:
- Updated MapCanvas.tsx
- Updated TileSprite.tsx with drag handling
- Updated useTileOperations.ts

**Verification**:
- Delete tool removes tiles on click
- Move tool allows dragging tiles
- Tiles snap to grid after drag
- Visual feedback clear for each tool
- Can't move tile to occupied space

---

### Phase 13: Layer Management
**Goal**: Implement layer switching and visibility

**Tasks**:
1. Create `src/components/Toolbar/LayerToggle.tsx`:
   - Buttons/tabs for each layer (Floor, Wall, Decoration)
   - Show/hide layer visibility toggles
   - Highlight active layer
   - "All layers" option

2. Update `TileLayer.tsx`:
   - Respect layer visibility setting
   - Don't render if layer hidden
   - Gray out non-active layers (optional)

3. Update tile operations:
   - Only place tiles on active layer
   - Only select/delete tiles on active layer (or all if "All" selected)

**Critical Files**:
- `/home/kaue/Documentos/projects/rpgmap_builder/src/components/Toolbar/LayerToggle.tsx`
- Updated TileLayer.tsx
- Updated editorStore with layer state

**Verification**:
- Can switch between layers
- Tiles only placed on active layer
- Can hide/show layers
- Visual feedback for active layer
- "All layers" mode works

---

### Phase 14: Toolbar - Map Controls
**Goal**: Create top toolbar with map-level controls

**Tasks**:
1. Create `src/components/Toolbar/Toolbar.tsx`:
   - Fixed top bar layout
   - Container for control buttons
   - Styling consistent with sidebar

2. Create `src/components/Toolbar/MapInfo.tsx`:
   - Display map name (editable)
   - Show grid dimensions
   - Show tile count
   - Quick stats

3. Create `src/components/Toolbar/ActionButtons.tsx`:
   - New Map button (clear current map)
   - Save Map button (download JSON)
   - Load Map button (upload JSON)
   - Export Image button (future)

4. Update `src/App.tsx`:
   - Add Toolbar above canvas
   - Three-section layout (toolbar, sidebar, canvas)

**Critical Files**:
- `/home/kaue/Documentos/projects/rpgmap_builder/src/components/Toolbar/Toolbar.tsx`
- `/home/kaue/Documentos/projects/rpgmap_builder/src/components/Toolbar/MapInfo.tsx`
- `/home/kaue/Documentos/projects/rpgmap_builder/src/components/Toolbar/ActionButtons.tsx`
- Updated App.tsx

**Verification**:
- Toolbar displays at top
- Map info updates in real-time
- All buttons present
- Layout responsive

---

### Phase 15: Save/Load System
**Goal**: Implement map persistence

**Tasks**:
1. **Export (Save)**:
   - Update `ActionButtons.tsx`:
     - "Save Map" button calls `mapStore.exportMap()`
     - Get JSON string
     - Trigger file download using `fileUtils.downloadFile()`
     - Default filename: `map_${mapName}_${timestamp}.json`

2. **Import (Load)**:
   - Update `ActionButtons.tsx`:
     - "Load Map" button opens file picker
     - Read file using `fileUtils.readFile()`
     - Parse JSON and validate structure
     - Call `mapStore.loadMap()`
     - Handle errors gracefully (invalid JSON, wrong format)

3. **New Map**:
   - "New Map" button shows confirmation dialog
   - Calls `mapStore.clearMap()`
   - Resets to empty grid

4. **Auto-save** (optional):
   - Save to localStorage every minute
   - Restore on app load
   - Show "unsaved changes" indicator

**Critical Files**:
- Updated ActionButtons.tsx
- Updated fileUtils.ts with download/upload
- Updated mapStore.ts with import/export

**Verification**:
- Can save map to JSON file
- Downloaded file contains valid JSON
- Can load saved map back
- All tiles restore correctly
- Error handling works (invalid files)
- New map clears properly

---

### Phase 16: Keyboard Shortcuts
**Goal**: Add keyboard shortcuts for common actions

**Tasks**:
1. Create `src/hooks/useKeyboardShortcuts.ts`:
   - Listen for keydown events
   - Map keys to actions:
     - `P` - Place tool
     - `M` - Move tool
     - `D` - Delete tool
     - `G` - Toggle grid
     - `1-3` - Switch layers
     - `Ctrl+S` - Save map
     - `Ctrl+Z` - Undo (future)
     - `Ctrl+Y` - Redo (future)
     - `Delete` - Delete selected tile
   - Prevent default browser actions
   - Show keyboard shortcuts in UI (tooltips or help panel)

2. Update `src/App.tsx`:
   - Use `useKeyboardShortcuts()` hook
   - Pass shortcuts to relevant components

**Critical Files**:
- `/home/kaue/Documentos/projects/rpgmap_builder/src/hooks/useKeyboardShortcuts.ts`
- Updated App.tsx

**Verification**:
- All shortcuts work
- No conflicts with browser shortcuts
- Shortcuts documented (tooltips)
- Works while canvas focused

---

### Phase 17: UI Polish & Styling
**Goal**: Improve visual design and user experience

**Tasks**:
1. **Styling**:
   - Choose color scheme (dark theme recommended for editor)
   - Style sidebar with consistent padding, borders
   - Style toolbar with icons and better spacing
   - Style buttons with hover states
   - Add transitions and animations

2. **Visual Feedback**:
   - Loading states while assets load
   - Success/error notifications (toast messages)
   - Cursor changes for different tools
   - Hover states on all interactive elements
   - Disabled states for unavailable actions

3. **Responsive Design**:
   - Ensure canvas resizes properly
   - Collapsible sidebar on small screens
   - Touch-friendly controls for tablets

4. **Accessibility**:
   - Keyboard navigation
   - ARIA labels
   - Focus indicators
   - Color contrast

**Critical Files**:
- Updated component CSS/styles
- `/home/kaue/Documentos/projects/rpgmap_builder/src/index.css`
- Component-specific styles

**Verification**:
- UI looks polished and professional
- Consistent visual language
- Good user feedback
- Works on different screen sizes
- Accessible via keyboard

---

### Phase 18: Error Handling & Edge Cases
**Goal**: Handle errors and edge cases gracefully

**Tasks**:
1. **Asset Loading Errors**:
   - Handle failed image loads (show placeholder)
   - Handle missing catalog.json (show error message)
   - Retry mechanism for network failures

2. **Map Validation**:
   - Validate imported JSON structure
   - Handle corrupted map files
   - Validate tile positions (within grid bounds)
   - Handle missing asset references

3. **User Input Validation**:
   - Prevent placing tiles outside grid
   - Prevent negative zoom
   - Validate map name input
   - Sanitize file names for download

4. **Performance Edge Cases**:
   - Handle very large maps (100x100+)
   - Handle many tiles (1000+)
   - Optimize rendering for zoom levels
   - Implement tile batching if needed

**Critical Files**:
- Updated stores with error handling
- Updated fileUtils with validation
- Updated components with error boundaries

**Verification**:
- App doesn't crash on invalid input
- Clear error messages shown
- Graceful degradation
- Performance acceptable at scale

---

## Testing Strategy

### Manual Testing Checklist

**Asset System**:
- [ ] Assets load from catalog.json
- [ ] All categories display correctly
- [ ] Asset thumbnails render
- [ ] Clicking asset selects it

**Tile Placement**:
- [ ] Can place tiles on grid
- [ ] Tiles snap to grid correctly
- [ ] Can't place on occupied space
- [ ] Ghost preview shows before placement

**Tile Deletion**:
- [ ] Delete tool removes tiles
- [ ] Hover highlights tile to delete
- [ ] Can delete from any layer

**Tile Movement**:
- [ ] Can drag tiles to new positions
- [ ] Tiles snap to grid after drag
- [ ] Can't move to occupied space
- [ ] Original position cleared

**Layers**:
- [ ] Three layers render in order
- [ ] Can switch active layer
- [ ] Tiles only placed on active layer
- [ ] Layer visibility toggles work

**Viewport**:
- [ ] Mouse wheel zooms in/out
- [ ] Pan works with drag
- [ ] Grid scales correctly
- [ ] Tiles scale correctly

**Save/Load**:
- [ ] Can export map to JSON
- [ ] Downloaded file is valid JSON
- [ ] Can import saved map
- [ ] All tiles restore correctly
- [ ] Map metadata preserved

**UI/UX**:
- [ ] All tools work as expected
- [ ] Visual feedback clear
- [ ] Keyboard shortcuts work
- [ ] No console errors
- [ ] Responsive layout

---

## Future Enhancements (Post-MVP)

1. **Undo/Redo System**: Command pattern for history
2. **Multi-select**: Select and move/delete multiple tiles
3. **Copy/Paste**: Duplicate tiles or tile groups
4. **Rotation**: Rotate tiles 90/180/270 degrees
5. **Custom Assets**: User upload and asset management
6. **Asset Metadata**: Tags, search, filtering
7. **Export to Image**: PNG/JPEG export of map
8. **Minimap**: Bird's-eye view with viewport indicator
9. **Rulers**: Pixel/grid rulers on canvas edges
10. **Snap Settings**: Toggle grid snap, set snap increments
11. **Layers++**: Unlimited layers, layer opacity, blend modes
12. **Fill Tool**: Bucket fill for large areas
13. **Wall Tool**: Click-drag to draw walls
14. **Collision Layers**: Mark walkable/non-walkable areas
15. **Cloud Save**: Online storage and sharing
16. **Collaboration**: Real-time multi-user editing
17. **Templates**: Pre-made map templates
18. **Tile Sets**: Load/swap entire tile sets
19. **Properties Panel**: Edit tile properties (metadata, collisions)
20. **Export Formats**: Export to game engine formats (Tiled, Unity, Godot)

---

## Critical Files Summary

### Types & Constants
- `/home/kaue/Documentos/projects/rpgmap_builder/src/types/map.types.ts` - Core data structures
- `/home/kaue/Documentos/projects/rpgmap_builder/src/types/asset.types.ts` - Asset definitions
- `/home/kaue/Documentos/projects/rpgmap_builder/src/types/editor.types.ts` - Editor state types
- `/home/kaue/Documentos/projects/rpgmap_builder/src/constants/config.ts` - Configuration constants

### State Management
- `/home/kaue/Documentos/projects/rpgmap_builder/src/store/mapStore.ts` - Map data store
- `/home/kaue/Documentos/projects/rpgmap_builder/src/store/editorStore.ts` - Editor UI store
- `/home/kaue/Documentos/projects/rpgmap_builder/src/store/assetStore.ts` - Asset catalog store

### Utilities
- `/home/kaue/Documentos/projects/rpgmap_builder/src/utils/gridUtils.ts` - Grid calculations
- `/home/kaue/Documentos/projects/rpgmap_builder/src/utils/tileUtils.ts` - Tile operations
- `/home/kaue/Documentos/projects/rpgmap_builder/src/utils/fileUtils.ts` - File import/export
- `/home/kaue/Documentos/projects/rpgmap_builder/src/utils/assetLoader.ts` - Asset loading

### Components
- `/home/kaue/Documentos/projects/rpgmap_builder/src/components/MapEditor.tsx` - Main layout orchestrator
- `/home/kaue/Documentos/projects/rpgmap_builder/src/components/MapCanvas/MapCanvas.tsx` - Konva Stage
- `/home/kaue/Documentos/projects/rpgmap_builder/src/components/MapCanvas/TileLayer.tsx` - Layer rendering
- `/home/kaue/Documentos/projects/rpgmap_builder/src/components/MapCanvas/TileSprite.tsx` - Individual tiles
- `/home/kaue/Documentos/projects/rpgmap_builder/src/components/Sidebar/AssetPalette.tsx` - Asset selection
- `/home/kaue/Documentos/projects/rpgmap_builder/src/components/Toolbar/ActionButtons.tsx` - Save/Load

### Assets
- `/home/kaue/Documentos/projects/rpgmap_builder/public/assets/catalog.json` - Asset manifest
- `/home/kaue/Documentos/projects/rpgmap_builder/public/assets/tiles/` - Tile images

---

## Recommended Implementation Order

1. **Phase 1-4**: Foundation (setup, types, stores, utils)
2. **Phase 5**: Asset system (critical for testing)
3. **Phase 6-7**: Canvas rendering (grid + tiles)
4. **Phase 8**: Viewport controls (pan/zoom)
5. **Phase 9-10**: Sidebar UI (assets + tools)
6. **Phase 11-12**: Core functionality (place/delete/move)
7. **Phase 13**: Layer management
8. **Phase 14-15**: Toolbar and save/load
9. **Phase 16-18**: Polish and hardening

**Estimated Completion**: 18 phases, can complete MVP (Phases 1-15) in focused development sessions.

---

## Success Criteria

The RPG Map Builder MVP is complete when:
- ✅ Users can select assets from sidebar
- ✅ Users can place tiles on canvas with click
- ✅ Users can delete tiles
- ✅ Users can move tiles with drag-and-drop
- ✅ Three layers work correctly (floor/wall/decoration)
- ✅ Pan and zoom work smoothly
- ✅ Maps can be saved to JSON
- ✅ Saved maps can be loaded back
- ✅ UI is intuitive and responsive
- ✅ No critical bugs or crashes
- ✅ Performance acceptable (smooth with 100+ tiles)
