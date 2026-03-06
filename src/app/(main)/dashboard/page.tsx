'use client';

import React from 'react';
import { Typography, Button, Row, Col, Space, Badge } from 'antd';
import {
    FormOutlined,
    CalendarOutlined,
    CheckCircleOutlined,
    BulbOutlined,
    HistoryOutlined
} from '@ant-design/icons';
import { mockDashboardData } from '@/data/mockDashboard';
import MetricCard from '@/components/dashboard/MetricCard';
import MainChart from '@/components/dashboard/MainChart';
import { COLORS } from '@/constants/colors';

const { Title, Text, Paragraph } = Typography;

export default function DashboardPage() {
    const { metrics, mainChart, recentActivities } = mockDashboardData;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>

            {/* Hero Header Section */}
            <section style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                borderBottom: `1px solid ${COLORS.border.light}`,
                paddingBottom: '24px',
                flexWrap: 'wrap',
                gap: '24px'
            }}>
                <div>
                    <Title level={1} style={{ fontSize: '36px', fontWeight: 900, marginBottom: '12px', letterSpacing: '-0.5px' }}>
                        Tesla Model 3
                    </Title>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '14px' }}>
                        <Text type="secondary" style={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '12px' }}>
                            2022 Performance
                        </Text>
                        <div style={{ height: '16px', width: '1px', backgroundColor: '#cbd5e1' }}></div>
                        <Text strong>45,000 km</Text>
                    </div>
                </div>

                <Button
                    type="primary"
                    icon={<FormOutlined />}
                    size="large"
                    style={{
                        backgroundColor: COLORS.primary,
                        borderRadius: '12px',
                        height: '48px',
                        padding: '0 32px',
                        fontWeight: 'bold',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        boxShadow: '0 8px 30px rgba(236, 91, 19, 0.3)'
                    }}
                >
                    Update Kilometers
                </Button>
            </section>

            <Row gutter={[40, 40]}>
                {/* Left Column (Alerts & Charts) */}
                <Col xs={24} lg={16} style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>

                    {/* Upcoming Maintenance */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
                            <CalendarOutlined style={{ color: COLORS.primary, fontSize: '20px' }} />
                            <Title level={4} style={{ margin: 0, fontWeight: 'bold' }}>Upcoming Maintenance</Title>
                        </div>

                        <Row gutter={[16, 16]}>
                            {metrics.map(metric => (
                                <Col xs={24} sm={12} key={metric.id}>
                                    <MetricCard data={metric} />
                                </Col>
                            ))}
                        </Row>
                    </div>

                    {/* Visual Analytics Placeholder (Using same chart data for both for structural mirroring of original HTML) */}
                    <Row gutter={[40, 40]}>
                        <Col xs={24} sm={12}>
                            <MainChart data={mainChart.data} title={mainChart.title} />
                        </Col>
                        <Col xs={24} sm={12}>
                            {/* Just reusing mainChart to fulfill the UI structure for "Kilometers Over Time" view */}
                            <MainChart data={mainChart.data} title="Kilometers Over Time" />
                        </Col>
                    </Row>

                </Col>

                {/* Right Column (Logs & Tips) */}
                <Col xs={24} lg={8} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                    {/* Recent Logs List */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
                            <HistoryOutlined style={{ color: COLORS.text.placeholder, fontSize: '20px' }} />
                            <Title level={4} style={{ margin: 0, fontWeight: 'bold' }}>Recent Logs</Title>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {recentActivities.map((activity, index) => (
                                <div key={activity.id} style={{
                                    padding: '20px',
                                    backgroundColor: COLORS.background.surface,
                                    borderRadius: '16px',
                                    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                                    border: `1px solid ${COLORS.background.muted}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '16px'
                                }}>
                                    <div style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '50%',
                                        backgroundColor: 'rgba(34, 197, 94, 0.1)',
                                        color: '#16a34a',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <CheckCircleOutlined />
                                    </div>
                                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                                        <Text strong style={{ fontSize: '14px' }}>{activity.description}</Text>
                                        <Text type="secondary" style={{ fontSize: '12px' }}>{activity.timestamp}</Text>
                                    </div>
                                    <Text type="secondary" strong style={{ fontSize: '12px' }}>
                                        {/* Mock static pricing to mimic HTML */}
                                        ${[85, 40, 320][index] || 100}.00
                                    </Text>
                                </div>
                            ))}
                        </div>

                        <Button
                            block
                            type="dashed"
                            style={{ marginTop: '24px', height: '56px', borderRadius: '16px', fontWeight: 600, color: COLORS.text.muted }}
                        >
                            View Full History
                        </Button>
                    </div>

                    {/* Pro Tip Callout */}
                    <div style={{
                        backgroundColor: 'rgba(236, 91, 19, 0.05)',
                        padding: '24px',
                        borderRadius: '24px',
                        border: '1px solid rgba(236, 91, 19, 0.1)',
                        marginTop: '16px'
                    }}>
                        <BulbOutlined style={{ color: COLORS.primary, fontSize: '24px', marginBottom: '12px' }} />
                        <Title level={5} style={{ color: COLORS.primary, margin: 0, marginBottom: '8px', fontWeight: 'bold' }}>Pro Tip</Title>
                        <Paragraph style={{ color: COLORS.text.secondary, fontSize: '12px', lineHeight: 1.6, margin: 0 }}>
                            Rotating your tires every 8,000 km can extend their lifespan by up to 20%. You are 1,200 km away from your next rotation.
                        </Paragraph>
                    </div>

                </Col>
            </Row>

        </div>
    );
}
