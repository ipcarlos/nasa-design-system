// Fix: Import React to allow usage of React.ReactNode type
import React from 'react';

export type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type Size = 'sm' | 'md' | 'lg';

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
  category: 'guide' | 'components' | 'views';
}

export interface RocketStats {
  id: string;
  name: string;
  status: 'active' | 'maintenance' | 'launched';
  fuelLevel: number;
  velocity: number;
}