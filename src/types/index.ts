export interface NavItem {
  label: string;
  path: string;
}

export interface PageMeta {
  title: string;
  description: string;
  path: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: 'message' | 'phone' | 'users' | 'shield';
}
