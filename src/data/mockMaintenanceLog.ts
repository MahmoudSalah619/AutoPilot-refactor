import { MaintenanceRecord } from '@/types';

export const mockMaintenanceRecords: MaintenanceRecord[] = [
    { id: 'm1', service: 'Tire Rotation & Balance', date: '2023-01-15', kilometers: 45000, intervalKm: 10000, costEGP: 800, status: 'Completed', iconName: 'ToolOutlined', iconColor: '#3b82f6' },
    { id: 'm2', service: 'Oil Change', date: '2023-06-20', kilometers: 55000, intervalKm: 10000, costEGP: 1200, status: 'Completed', iconName: 'SettingOutlined', iconColor: '#10b981' },
    { id: 'm3', service: 'Brake Inspection', date: '2023-11-05', kilometers: 62000, intervalKm: 20000, costEGP: 500, status: 'Completed', iconName: 'WarningOutlined', iconColor: '#f59e0b' },
];

export const maintenanceStats = {
    totalSpentEGP: 2500,
    nextServiceKm: 65000,
    currentOdometerKm: 62500,
    odometerProgressPercent: 90,
};
