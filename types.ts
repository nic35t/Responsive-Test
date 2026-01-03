import { LucideIcon } from 'lucide-react';

export interface Device {
  id: string;
  name: string;
  width: number;
  height: number;
  icon: LucideIcon;
  type: 'mobile' | 'tablet' | 'desktop';
  hasNotch?: boolean;
}

export interface ViewState {
  mobile: boolean;
  tablet: boolean;
  desktop: boolean;
}

export interface Preset {
  name: string;
  width: number;
  height: number;
  hasNotch?: boolean;
}