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
