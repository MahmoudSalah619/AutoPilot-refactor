import React, { ReactNode } from 'react';
import { Card, Progress } from 'antd';
import { COLORS } from '@/constants/colors';

interface StatCardProps {
    label: string;
    value: string | number;
    unit?: string;
    trend?: ReactNode;
    progress?: number;
}

export default function StatCard({ label, value, unit, trend, progress }: StatCardProps) {
    return (
        <Card
            variant="outlined"
            style={{ borderRadius: '16px', height: '100%', display: 'flex', flexDirection: 'column' }}
            bodyStyle={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
        >
            <span style={{ color: COLORS.text.secondary, marginBottom: '8px', display: 'block' }}>{label}</span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
                <h3 style={{ margin: 0, fontWeight: 'bold', fontSize: '24px' }}>{value}</h3>
                {unit && <span style={{ color: COLORS.text.secondary }}>{unit}</span>}
                {trend && <span style={{ marginLeft: 'auto' }}>{trend}</span>}
            </div>
            {progress !== undefined && (
                <Progress
                    percent={progress}
                    showInfo={false}
                    strokeColor={COLORS.primary}
                    trailColor={COLORS.border.light}
                    style={{ marginTop: '16px' }}
                />
            )}
        </Card>
    );
}
