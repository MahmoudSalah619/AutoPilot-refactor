import React from 'react';
import { Row, Col } from 'antd';
import { ArrowUpOutlined, CalendarOutlined } from '@ant-design/icons';
import StatCard from './StatCard';
import { COLORS } from '@/constants/colors';

interface StatsOverviewProps {
    stats: {
        totalSpentEGP: number;
        nextServiceKm: number;
        currentOdometerKm: number;
        odometerProgressPercent: number;
    };
}

export default function StatsOverview({ stats }: StatsOverviewProps) {
    return (
        <Row gutter={[24, 24]}>
            <Col xs={24} md={8}>
                <StatCard
                    label="Total Spent (YTD)"
                    value={stats.totalSpentEGP.toLocaleString()}
                    unit="EGP"
                    trend={<span style={{ color: COLORS.success, fontSize: '14px', fontWeight: '500' }}><ArrowUpOutlined /> 12% vs last year</span>}
                />
            </Col>
            <Col xs={24} md={8}>
                <StatCard
                    label="Next Service Due"
                    value={stats.nextServiceKm.toLocaleString()}
                    unit="km"
                    trend={<span style={{ color: COLORS.primary, display: 'flex', alignItems: 'center', gap: '4px' }}><CalendarOutlined /> Est. Dec 15</span>}
                />
            </Col>
            <Col xs={24} md={8}>
                <StatCard
                    label="Current Odometer"
                    value={stats.currentOdometerKm.toLocaleString()}
                    unit="km"
                    progress={stats.odometerProgressPercent}
                />
            </Col>
        </Row>
    );
}
