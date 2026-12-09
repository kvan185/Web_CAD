import { DrawingMetadata } from './types';
import { CORE_DRAWINGS } from './data/coreDrawings';
import { SYSTEM_DRAWINGS } from './data/systemDrawings';
import { TOWER_AND_DETAIL_DRAWINGS } from './data/towerAndDetailDrawings';

export type { DrawingMetadata, MasterDrawingChild, MasterDrawingGroup } from './types';
export { MASTER_DRAWING_GROUPS, getMasterDrawingGroup } from './masterGroups';

export const DRAWING_REGISTRY: Record<string, DrawingMetadata> = {
  ...CORE_DRAWINGS,
  ...SYSTEM_DRAWINGS,
  ...TOWER_AND_DETAIL_DRAWINGS,
};

export const ALL_DRAWINGS = Object.values(DRAWING_REGISTRY);
