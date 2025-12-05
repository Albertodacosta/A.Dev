export type Theme = 'light' | 'dark';

export interface NavLink {
  label: string;
  path: string;
}

export interface ExternalLink {
  label: string;
  url: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'code' | 'cpu' | 'layers';
}
