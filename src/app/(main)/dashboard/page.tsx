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
import styles from './dashboard.module.css';

const { Title, Text, Paragraph } = Typography;

export default function DashboardPage() {
    const { metrics, mainChart, recentActivities } = mockDashboardData;

    return (
        <div className={styles.pageWrapper}>

            {/* Hero Header Section */}
            <section className={styles.heroHeader}>
                <div>
                    <Title level={1} className={styles.carTitle}>
                        Tesla Model 3
                    </Title>
                    <div className={styles.carSubHeader}>
                        <Text type="secondary" className={styles.carModel}>
                            2022 Performance
                        </Text>
                        <div className={styles.divider}></div>
                        <Text strong>45,000 km</Text>
                    </div>
                </div>

                <Button
                    type="primary"
                    icon={<FormOutlined />}
                    size="large"
                    className={styles.updateButton}
                >
                    Update Kilometers
                </Button>
            </section>

            <Row gutter={[40, 40]}>
                {/* Left Column (Alerts & Charts) */}
                <Col xs={24} lg={16} className={styles.leftColumn}>

                    {/* Upcoming Maintenance */}
                    <div>
                        <div className={styles.sectionHeader}>
                            <CalendarOutlined className={styles.sectionIconPrimary} />
                            <Title level={4} className={styles.sectionTitle}>Upcoming Maintenance</Title>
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
                <Col xs={24} lg={8} className={styles.rightColumn}>

                    {/* Recent Logs List */}
                    <div>
                        <div className={styles.sectionHeader}>
                            <HistoryOutlined className={styles.sectionIconMuted} />
                            <Title level={4} className={styles.sectionTitle}>Recent Logs</Title>
                        </div>

                        <div className={styles.activityList}>
                            {recentActivities.map((activity, index) => (
                                <div key={activity.id} className={styles.activityItem}>
                                    <div className={styles.activityIconWrapper}>
                                        <CheckCircleOutlined />
                                    </div>
                                    <div className={styles.activityContent}>
                                        <Text strong className={styles.activityDescription}>{activity.description}</Text>
                                        <Text type="secondary" className={styles.activityTimestamp}>{activity.timestamp}</Text>
                                    </div>
                                    <Text type="secondary" strong className={styles.activityAmount}>
                                        {/* Mock static pricing to mimic HTML */}
                                        ${[85, 40, 320][index] || 100}.00
                                    </Text>
                                </div>
                            ))}
                        </div>

                        <Button
                            block
                            type="dashed"
                            className={styles.viewHistoryButton}
                        >
                            View Full History
                        </Button>
                    </div>

                    {/* Pro Tip Callout */}
                    <div className={styles.tipCard}>
                        <BulbOutlined className={styles.tipIcon} />
                        <Title level={5} className={styles.tipTitle}>Pro Tip</Title>
                        <Paragraph className={styles.tipText}>
                            Rotating your tires every 8,000 km can extend their lifespan by up to 20%. You are 1,200 km away from your next rotation.
                        </Paragraph>
                    </div>

                </Col>
            </Row>

        </div>
    );
}

