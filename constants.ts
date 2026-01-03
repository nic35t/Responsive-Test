import { Smartphone, Tablet, Monitor } from 'lucide-react';
import { Device, Preset } from './types';

export const DEVICE_PRESETS: Record<'mobile' | 'tablet' | 'desktop', Preset[]> = {
  mobile: [
    { name: 'iPhone SE', width: 375, height: 667, hasNotch: false },
    { name: 'iPhone 14', width: 390, height: 844, hasNotch: true },
    { name: 'iPhone 14 Pro Max', width: 430, height: 932, hasNotch: true },
    { name: 'Pixel 7', width: 412, height: 915, hasNotch: false },
    { name: 'Samsung Galaxy S23', width: 360, height: 780, hasNotch: false },
    { name: 'Samsung Galaxy S23 Ultra', width: 412, height: 915, hasNotch: false },
  ],
  tablet: [
    { name: 'iPad Mini', width: 768, height: 1024 },
    { name: 'iPad Pro 11"', width: 834, height: 1194 },
    { name: 'iPad Pro 12.9"', width: 1024, height: 1366 },
    { name: 'Galaxy Tab S8', width: 800, height: 1280 },
    { name: 'Surface Pro 8', width: 2880, height: 1920 },
  ],
  desktop: [
    { name: 'Laptop (13")', width: 1280, height: 800 },
    { name: 'Laptop (15")', width: 1440, height: 900 },
    { name: 'Desktop (1080p)', width: 1920, height: 1080 },
    { name: 'Desktop (4K)', width: 3840, height: 2160 },
  ]
};

export const DEVICES: Device[] = [
  { 
    id: 'mobile', 
    name: 'iPhone SE', 
    width: 375, 
    height: 667, 
    icon: Smartphone, 
    type: 'mobile',
    hasNotch: false
  },
  { 
    id: 'tablet', 
    name: 'iPad Mini', 
    width: 768, 
    height: 1024, 
    icon: Tablet, 
    type: 'tablet' 
  },
  { 
    id: 'desktop', 
    name: 'Laptop (13")', 
    width: 1280, 
    height: 800, 
    icon: Monitor, 
    type: 'desktop' 
  }
];

export const DEFAULT_URL = 'http://localhost:3000';