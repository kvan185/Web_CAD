import { AccessoryMetadata } from './types';
import { MECHANICAL_ACCESSORIES } from './data/mechanicalParts';
import { DRIVE_AND_BEARING_ACCESSORIES } from './data/driveAndBearingParts';
import { ENCLOSURE_AND_DUCT_ACCESSORIES } from './data/enclosureAndDuctParts';

export type {
  Specification,
  AssemblyAnchor,
  ModelPart,
  ParamDefinition,
  AccessoryParamDefinition,
  AccessoryMetadata,
} from './types';

export const ACCESSORY_REGISTRY: Record<string, AccessoryMetadata> = {
  ...MECHANICAL_ACCESSORIES,
  ...DRIVE_AND_BEARING_ACCESSORIES,
  ...ENCLOSURE_AND_DUCT_ACCESSORIES,
};

export const ALL_ACCESSORIES = Object.values(ACCESSORY_REGISTRY);

export const ACCESSORY_CATEGORIES = Array.from(
  new Set(ALL_ACCESSORIES.map((item) => item.category))
);
