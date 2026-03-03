import { DashboardMockState, StatisticCard, ChartDataPoint } from '@/types';

export const mockDashboardData: DashboardMockState = {
    metrics: [
        {
            id: 'm1',
            title: 'Oil Change',
            value: '500 km',
            trend: 'down',
            trendValue: 'Overdue'
        },
        {
            id: 'm2',
            title: 'Brake Service',
            value: '50,000 km',
            trend: 'up',
            trendValue: 'Next Month'
        }
    ],
    mainChart: {
        title: 'Cost Analysis (USD)',
        data: [
            { name: 'Jan', value: 120 },
            { name: 'Feb', value: 240 },
            { name: 'Mar', value: 80 },
            { name: 'Apr', value: 310 },
            { name: 'May', value: 150 },
            { name: 'Jun', value: 90 },
        ]
    },
    recentActivities: [
        {
            id: 'a1',
            description: 'Oil Change',
            timestamp: 'June 12, 2023',
            status: 'success'
        },
        {
            id: 'a2',
            description: 'Tire Rotation',
            timestamp: 'May 20, 2023',
            status: 'success'
        },
        {
            id: 'a3',
            description: 'Brake Service',
            timestamp: 'March 05, 2023',
            status: 'success'
        }
    ]
};
