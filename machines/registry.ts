import { MachineMetadata } from './types';
import { MIXING_AND_PROCESSING_MACHINES } from './data/mixersAndProcessing';
import { ROASTER_MACHINES } from './data/roasters';
import { SMOKE_TOWER_MACHINES } from './data/smokeTowers';

export type { ParamDefinition, MachineMetadata } from './types';

export const MACHINE_REGISTRY: Record<string, MachineMetadata> = {
  ...MIXING_AND_PROCESSING_MACHINES,
  ...ROASTER_MACHINES,
  ...SMOKE_TOWER_MACHINES,
};

export const ALL_MACHINES = Object.values(MACHINE_REGISTRY);
