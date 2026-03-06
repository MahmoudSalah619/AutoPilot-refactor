import React from 'react';
import { Card } from 'antd';
import { COLORS } from '@/constants/colors';

interface ChartPoint {
    x: number;
    y: number;
    cx: number;
    cy: number;
}

interface EfficiencyChartProps {
    points: ChartPoint[];
    avgKmL: number;
}

export default function EfficiencyChart({ points, avgKmL }: EfficiencyChartProps) {
    // A simplistic path generator for the points to replicate the HTML curve
    const pathD = points.length > 0
        ? `M ${points[0].x} ${points[0].y} ` + points.slice(1).map(p => `S ${p.cx} ${p.cy}, ${p.x} ${p.y}`).join(' ')
        : '';

    return (
        <Card
            variant="outlined"
            style={{ borderRadius: '16px', height: '100%', display: 'flex', flexDirection: 'column' }}
            bodyStyle={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                <div>
                    <h4 style={{ margin: 0, fontWeight: 'bold', fontSize: '20px' }}>Efficiency Trend</h4>
                    <span style={{ color: COLORS.text.secondary, display: 'block', marginTop: '4px' }}>Last 6 months</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <h3 style={{ margin: 0, color: COLORS.primary, fontSize: '24px' }}>{avgKmL.toFixed(1)}</h3>
                    <span style={{ color: COLORS.text.secondary }}>Avg km/L</span>
                </div>
            </div>

            <div style={{ flex: 1, minHeight: '150px', position: 'relative' }}>
                <svg width="100%" height="100%" viewBox="0 0 300 120" preserveAspectRatio="none" style={{ position: 'absolute', bottom: 0, left: 0 }}>
                    <defs>
                        <linearGradient id="efficiencyGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={COLORS.primary} stopOpacity={0.2} />
                            <stop offset="100%" stopColor={COLORS.primary} stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    {pathD && (
                        <>
                            {/* Fill */}
                            <path d={`${pathD} L 300 120 L 0 120 Z`} fill="url(#efficiencyGradient)" />
                            {/* Stroke */}
                            <path d={pathD} fill="none" stroke={COLORS.primary} strokeWidth="3" strokeLinecap="round" />
                        </>
                    )}
                </svg>
            </div>
        </Card>
    );
}
