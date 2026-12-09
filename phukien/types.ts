export interface Specification {
  label: string;
  value: string;
  note?: string;
}

export interface AssemblyAnchor {
  type: 'shaft' | 'surface' | 'bolt_pattern' | 'flange' | 'chassis' | 'fastener';
  mountingHoles?: string;
  fitDimension?: string;
  note?: string;
}

export interface ModelPart {
  url: string;
  name: string;
  color: string;
  metalness: number;
  roughness: number;
}

export interface ParamDefinition {
  id: string;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  description: string;
  category: 'Kích Thước' | 'Kết Cấu' | 'Vật Tư';
}

export interface AccessoryMetadata {
  slug: string;
  name: string;
  code: string;
  folder: string;
  category: 'Gối Đỡ & Bạc Đạn' | 'Động Cơ & Truyền Động' | 'Bu Lông & Gá Kẹp' | 'Cụm Chế Tạo Xưởng' | 'Ống & Cách Nhiệt';
  material: string;
  description: string;
  modelObj: string;
  specifications: Specification[];
  assemblyAnchor: AssemblyAnchor;
  parts?: ModelPart[];
  customColor?: string;
  metalness?: number;
  roughness?: number;
  modelRotation?: [number, number, number];
  paramDefinitions?: ParamDefinition[];
  defaultParams?: Record<string, number>;
}

export type AccessoryParamDefinition = ParamDefinition;
