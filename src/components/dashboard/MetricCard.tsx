'use client';

import React from 'react';
import { Card, Typography, Space, Badge } from 'antd';
import { SettingOutlined, ToolOutlined } from '@ant-design/icons';
import { StatisticCard } from '@/types';
import { COLORS } from '@/constants/colors';

const { Title, Text } = Typography;

interface MetricCardProps {
    data: StatisticCard;
}

export default function MetricCard({ data }: MetricCardProps) {
    const isOverdue = data.trendValue === 'Overdue';
    const colorType = isOverdue ? 'red' : 'blue';

    const iconStyle = {
        color: isOverdue ? COLORS.error : COLORS.info,
        backgroundColor: isOverdue ? 'rgba(239, 68, 68, 0.1)' : 'rgba(59, 130, 246, 0.1)',
        padding: '8px',
        borderRadius: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    };

    const badgeStyle = {
        backgroundColor: isOverdue ? 'rgba(239, 68, 68, 0.1)' : 'rgba(59, 130, 246, 0.1)',
        color: isOverdue ? COLORS.error : COLORS.info,
        fontSize: '10px',
        fontWeight: 'bold',
        textTransform: 'uppercase' as const,
        letterSpacing: '1px',
        padding: '4px 8px',
        borderRadius: '4px',
    };

    return (
        <Card
            bordered={false}
            style={{
                borderRadius: '16px',
                borderLeft: `4px solid ${isOverdue ? COLORS.error : COLORS.info}`,
                boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
            }}
            bodyStyle={{ padding: '24px' }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div style={iconStyle}>
                    {isOverdue ? <SettingOutlined /> : <ToolOutlined />}
                </div>
                <span style={badgeStyle}>{data.trendValue}</span>
            </div>

            <Title level={4} style={{ margin: 0, fontWeight: 'bold' }}>
                {data.title}
            </Title>

            <Text type="secondary" style={{ display: 'block', marginTop: '4px', fontSize: '14px' }}>
                {isOverdue ? `${data.value} past due date` : `Scheduled at ${data.value}`}
            </Text>
        </Card>
    );
}
