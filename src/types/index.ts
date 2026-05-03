import React from 'react';

// User Authentication Models
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  avatarUrl?: string; // Optional for navigation bar rendering
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  login: (credentials: any) => Promise<void>; // Mock login action
  signup: (credentials: any) => Promise<void>; // Mock signup action
  logout: () => void;
}

// Dashboard Mock Data Models
export interface StatisticCard {
  id: string;
  title: string;
  value: string | number;
  trend: 'up' | 'down' | 'neutral'; // Typically green/red styling in HTML
  trendValue: string; // e.g. "+15%"
}

export interface ChartDataPoint {
  name: string;      // X-axis (e.g. Month "Jan", Day "Mon")
  value: number;     // Primary metric
  secondaryValue?: number; // Optional secondary metric for dual-line charts
}

export interface DashboardMockState {
  metrics: StatisticCard[];
  mainChart: {
    title: string;
    data: ChartDataPoint[];
  };
  recentActivities: {
    id: string;
    description: string;
    timestamp: string;
    status: 'success' | 'pending' | 'failed';
  }[];
}

// HTML to React Feature Models
export interface GasEntry {
  id: string;
  date: string;           // ISO date string, e.g. "2023-10-28"
  kilometers: number;     // Distance driven since last fill-up
  liters: number;         // Liters of fuel added
  efficiency: number;     // Derived: kilometers / liters (km/L)
}

export type MaintenanceStatus = 'Completed' | 'Upcoming' | 'Overdue';

export interface MaintenanceRecord {
  id: string;
  service: string;            // e.g. "Tire Rotation & Balance"
  date: string;               // ISO date string
  kilometers: number;         // Odometer reading at service time
  intervalKm: number;         // Recommended km interval between services
  costEGP: number;            // Cost in Egyptian Pounds
  status: MaintenanceStatus;
  iconName: string;           // Ant Design icon component name
  iconColor: string;          // CSS color string for the icon badge background
}

export interface ServiceReminder {
  id: string;
  service: string;             // e.g. "State Inspection", "Oil Change"
  date: string;                // ISO date string
  notes: string;               // Optional freeform notes
  status: MaintenanceStatus;
  iconName: string;            // Ant Design icon component name
  iconColor: string;           // CSS color for icon badge
}

export interface EmptyStateProps {
  message: string;       // e.g. "No gas entries yet. Add your first fill-up above."
  icon?: React.ReactNode; // Optional Ant Design icon element
}

export interface StatusBadgeProps {
  status: MaintenanceStatus;
}

// Profile Redesign Models
export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  avatarUrl: string;
  memberSince: string;
  accountStatus: 'Active' | 'Inactive';
}

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  vin: string;
  licensePlate: string;
  mileage: number;
  lastService: string;
  softwareVersion: string;
  isEv: boolean;
  carImage: string;
  isPrimary: boolean;
}
