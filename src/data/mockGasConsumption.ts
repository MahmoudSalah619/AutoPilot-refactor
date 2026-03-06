import { GasEntry } from '@/types';

export const mockGasEntries: GasEntry[] = [
    { id: 'g1', date: '2023-10-28', kilometers: 420.5, liters: 35.2, efficiency: 11.9 },
    { id: 'g2', date: '2023-11-15', kilometers: 380.0, liters: 32.0, efficiency: 11.8 },
    { id: 'g3', date: '2023-12-05', kilometers: 450.2, liters: 38.5, efficiency: 11.7 },
];

export const quickStats = {
    totalKm: 1250,
    totalLiters: 105.7,
    progressPercent: 65,
};

export const efficiencyChartPoints = [
    { x: 0, y: 100, cx: 20, cy: 90 },
    { x: 50, y: 70, cx: 80, cy: 50 },
    { x: 100, y: 80, cx: 120, cy: 90 },
    { x: 150, y: 40, cx: 180, cy: 30 },
    { x: 200, y: 50, cx: 220, cy: 60 },
    { x: 250, y: 20, cx: 270, cy: 10 },
    { x: 300, y: 30, cx: 320, cy: 20 }
];
