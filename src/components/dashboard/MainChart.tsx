'use client';

import React from 'react';
import { Card, Typography } from 'antd';
import { ResponsiveContainer, LineChart, Line, XAxis, Tooltip, CartesianGrid } from 'recharts';
import { ChartDataPoint } from '@/types';
import { COLORS } from '@/constants/colors';

const { Title, Text } = Typography;

interface MainChartProps {
    data: ChartDataPoint[];
    title: string;
}

export default function MainChart({ data, title }: MainChartProps) {
    return (
        <Card
            bordered={true}
            style={{ borderRadius: '24px', borderColor: COLORS.background.muted, boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}
            bodyStyle={{ padding: '32px' }}
        >
            <Text style={{
                fontSize: '14px',
                fontWeight: 'bold',
                color: COLORS.text.placeholder,
                textTransform: 'uppercase',
                letterSpacing: '1px',
                display: 'block',
                marginBottom: '24px'
            }}>
                {title}
            </Text>

            <div style={{ height: `192px', width: '100%', borderBottom: '2px solid ${COLORS.background.subtle}`, borderLeft: `2px solid ${COLORS.background.subtle}`, position: 'relative' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={COLORS.background.muted} />
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 10, fontWeight: 'bold', fill: COLORS.text.placeholder }}
                            dy={10}
                        />
                        <Tooltip
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                            itemStyle={{ color: COLORS.primary, fontWeight: 'bold' }}
                            labelStyle={{ color: COLORS.text.muted }}
                        />
                        <Line
                            type="monotone"
                            dataKey="value"
                            stroke={COLORS.primary}
                            strokeWidth={3}
                            dot={{ r: 4, fill: COLORS.primary, strokeWidth: 0 }}
                            activeDot={{ r: 6, strokeWidth: 0 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
}
