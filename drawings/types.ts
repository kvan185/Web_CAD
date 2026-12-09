export interface DrawingMetadata {
  slug: string;
  name: string;
  filename: string;
  filepath: string;
  category: string;
  description: string;
  previewImage: string;
  isVector?: boolean;
  dwgUrl: string;
  dxfUrl: string;
  autodeskUrl?: string;
  childSlugs?: string[];
  parentSlug?: string;
  subTitle?: string;
  specifications: {
    label: string;
    value: string;
    note?: string;
  }[];
}

export interface MasterDrawingChild {
  slug: string;
  roleLabel: string;
}

export interface MasterDrawingGroup {
  parentSlug: string;
  title: string;
  description: string;
  childSlugs: MasterDrawingChild[];
}
