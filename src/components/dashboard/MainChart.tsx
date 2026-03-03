'use client';

import React from 'react';
import { Card, Typography } from 'antd';
import { ResponsiveContainer, LineChart, Line, XAxis, Tooltip, CartesianGrid } from 'recharts';
import { ChartDataPoint } from '@/types';

const { Title, Text } = Typography;

interface MainChartProps {
    data: ChartDataPoint[];
    title: string;
}

export default function MainChart({ data, title }: MainChartProps) {
    return (
        <Card
            bordered={true}
            style={{ borderRadius: '24px', borderColor: '#f1f5f9', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}
            bodyStyle={{ padding: '32px' }}
        >
            <Text style={{
                fontSize: '14px',
                fontWeight: 'bold',
                color: '#94a3b8',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                display: 'block',
                marginBottom: '24px'
            }}>
                {title}
            </Text>

            <div style={{ height: '192px', width: '100%', borderBottom: '2px solid #f8fafc', borderLeft: '2px solid #f8fafc', position: 'relative' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 10, fontWeight: 'bold', fill: '#94a3b8' }}
                            dy={10}
                        />
                        <Tooltip
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                            itemStyle={{ color: '#ec5b13', fontWeight: 'bold' }}
                            labelStyle={{ color: '#64748b' }}
                        />
                        <Line
                            type="monotone"
                            dataKey="value"
                            stroke="#ec5b13"
                            strokeWidth={3}
                            dot={{ r: 4, fill: '#ec5b13', strokeWidth: 0 }}
                            activeDot={{ r: 6, strokeWidth: 0 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
}
