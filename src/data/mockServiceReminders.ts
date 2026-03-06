import { ServiceReminder } from '@/types';

export const mockServiceReminders: ServiceReminder[] = [
    { id: 'r1', service: 'State Inspection', date: '2024-05-01', notes: 'Annual check', status: 'Upcoming', iconName: 'FileDoneOutlined', iconColor: '#3b82f6' },
    { id: 'r2', service: 'Battery Replacement', date: '2024-02-15', notes: 'Check voltage', status: 'Overdue', iconName: 'ThunderboltOutlined', iconColor: '#ef4444' },
    { id: 'r3', service: 'Oil Change', date: '2023-12-01', notes: 'Synthetic oil', status: 'Completed', iconName: 'SettingOutlined', iconColor: '#10b981' },
];
