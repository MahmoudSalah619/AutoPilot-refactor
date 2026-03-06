import React from 'react';
import { Card, Progress } from 'antd';
import { COLORS } from '@/constants/colors';

interface QuickStatsProps {
    stats: {
        totalKm: number;
        totalLiters: number;
        progressPercent: number;
    };
}

export default function QuickStatsCard({ stats }: QuickStatsProps) {
    return (
        <Card variant="outlined" style={{ borderRadius: '16px' }}>
            <h4 style={{ margin: 0, marginBottom: '24px', fontWeight: 'bold', fontSize: '20px' }}>Quick Stats</h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                    <span style={{ color: COLORS.text.secondary, display: 'block', marginBottom: '4px' }}>Total Distance</span>
                    <h3 style={{ margin: 0, fontSize: '24px' }}>{stats.totalKm.toLocaleString()} <span style={{ fontSize: '14px', color: COLORS.text.secondary, fontWeight: 'normal' }}>km</span></h3>
                </div>

                <div>
                    <span style={{ color: COLORS.text.secondary, display: 'block', marginBottom: '4px' }}>Fuel Consumed</span>
                    <h3 style={{ margin: 0, fontSize: '24px' }}>{stats.totalLiters.toFixed(1)} <span style={{ fontSize: '14px', color: COLORS.text.secondary, fontWeight: 'normal' }}>L</span></h3>
                </div>

                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ color: COLORS.text.secondary }}>Monthly Budget</span>
                        <span style={{ fontWeight: 600 }}>{stats.progressPercent}%</span>
                    </div>
                    <Progress percent={stats.progressPercent} showInfo={false} strokeColor={COLORS.primary} trailColor={COLORS.border.light} />
                </div>
            </div>
        </Card>
    );
}
