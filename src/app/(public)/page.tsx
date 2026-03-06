'use client';

import React from 'react';
import Link from 'next/link';
import { Button, Typography, Space, Card, Row, Col } from 'antd';
import {
    SafetyCertificateOutlined,
    HistoryOutlined,
    DashboardOutlined,
    BellOutlined,
    FolderOpenOutlined,
    WarningOutlined,
    AppleOutlined,
    AndroidOutlined,
    GlobalOutlined,
    ShareAltOutlined,
} from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

export default function LandingPage() {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#f8f6f6' }}>
            {/* Header */}
            <header
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '16px 40px',
                    backgroundColor: 'rgba(248, 246, 246, 0.8)',
                    backdropFilter: 'blur(10px)',
                    position: 'sticky',
                    top: 0,
                    zIndex: 50,
                    borderBottom: '1px solid #e2e8f0',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ec5b13' }}>
                    <SafetyCertificateOutlined style={{ fontSize: '24px' }} />
                    <Title level={4} style={{ margin: 0 }}>AutoPilot Zen</Title>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
                    <nav style={{ display: 'flex', gap: '32px' }}>
                        <Link href="#" style={{ color: '#475569', fontWeight: 500 }}>Features</Link>
                        <Link href="#" style={{ color: '#475569', fontWeight: 500 }}>Pricing</Link>
                        <Link href="#" style={{ color: '#475569', fontWeight: 500 }}>About</Link>
                    </nav>
                    <Space>
                        <Link href="/login">
                            <Button type="text" style={{ color: '#ec5b13', backgroundColor: 'rgba(236, 91, 19, 0.1)', borderRadius: '20px', fontWeight: 'bold' }}>
                                Login
                            </Button>
                        </Link>
                        <Button type="primary" style={{ backgroundColor: '#ec5b13', borderRadius: '20px', fontWeight: 'bold' }}>
                            Sign Up
                        </Button>
                    </Space>
                </div>
            </header>

            {/* Hero Section */}
            <main style={{ flex: 1 }}>
                <div style={{ padding: '96px 40px', maxWidth: '1400px', margin: '0 auto' }}>
                    <Row gutter={[48, 48]} align="middle">
                        <Col xs={24} lg={12}>
                            <Space orientation="vertical" size="large" style={{ width: '100%' }}>
                                <Text strong style={{ color: '#ec5b13', letterSpacing: '2px', textTransform: 'uppercase' }}>
                                    AI-Powered Simplicity
                                </Text>
                                <Title level={1} style={{ fontSize: '64px', fontWeight: 900, lineHeight: 1.1, margin: 0 }}>
                                    Predictive Car Maintenance, <span style={{ color: '#ec5b13' }}>Refined</span>
                                </Title>
                                <Paragraph style={{ fontSize: '20px', color: '#475569', maxWidth: '500px' }}>
                                    Experience peace of mind with AI-driven insights that keep your vehicle performing at its peak. Simple, serene, and smart diagnostics for the modern driver.
                                </Paragraph>
                                <Space size="middle">
                                    <Button type="primary" size="large" style={{ backgroundColor: '#ec5b13', borderRadius: '28px', height: '56px', padding: '0 32px', fontWeight: 'bold' }}>
                                        Get Started
                                    </Button>
                                    <Button size="large" style={{ borderRadius: '28px', height: '56px', padding: '0 32px', fontWeight: 'bold' }}>
                                        Try as Guest
                                    </Button>
                                </Space>
                            </Space>
                        </Col>
                        <Col xs={24} lg={12}>
                            <div style={{ position: 'relative', width: '100%', aspectRatio: '1/1', borderRadius: '32px', overflow: 'hidden', backgroundImage: 'url(https://lh3.googleusercontent.com/aida-public/AB6AXuB7LgjFfYrBhZvtlZjKUqzl-jnDpMRBAe3bAxVPUBbLTuJcWzaaxFh3YeyIf8hpp9cST4FCgexSyeQNA0D1Do-e31q-t54aRwl8JURgYTdqzKbnaJfVTJaqA_IpXYNp1b_IGav-BCytrl_55pAjdRQsF5A-vIEoaN0rHDCMePd5yHoZ2YGZ0e90DdRezEo8O1UNEHUvt39K5iO5R_8BCBO3hyYwoBtDjt4lb9wqX_HTPUsUZnqDpNH4Wh_sGz_uznO74O9xP08AMfXZ)', backgroundSize: 'cover', backgroundPosition: 'center', boxShadow: '0 4px 20px -2px rgba(236, 91, 19, 0.08)' }}>
                            </div>
                        </Col>
                    </Row>
                </div>

                {/* Features Section */}
                <div style={{ backgroundColor: '#f1f5f9', padding: '96px 40px' }}>
                    <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
                            <Title level={2} style={{ fontSize: '36px', fontWeight: 900 }}>Core Maintenance Tools</Title>
                            <Paragraph style={{ fontSize: '18px', color: '#475569', maxWidth: '600px', margin: '0 auto' }}>
                                Designed with minimalism at its heart, our tools remove the noise so you can focus on the journey.
                            </Paragraph>
                        </div>

                        <Row gutter={[32, 32]}>
                            <Col xs={24} md={12} lg={8}>
                                <Card bordered={false} style={{ borderRadius: '24px', height: '100%', boxShadow: '0 4px 20px -2px rgba(236, 91, 19, 0.08)' }}>
                                    <div style={{ width: '56px', height: '56px', borderRadius: '16px', backgroundColor: 'rgba(236, 91, 19, 0.1)', color: '#ec5b13', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                                        <DashboardOutlined style={{ fontSize: '24px' }} />
                                    </div>
                                    <Title level={4}>AI Predictions</Title>
                                    <Paragraph style={{ color: '#64748b' }}>Predict issues before they happen with smart diagnostics and neural pattern recognition.</Paragraph>
                                </Card>
                            </Col>

                            <Col xs={24} md={12} lg={8}>
                                <Card bordered={false} style={{ borderRadius: '24px', height: '100%', boxShadow: '0 4px 20px -2px rgba(236, 91, 19, 0.08)' }}>
                                    <div style={{ width: '56px', height: '56px', borderRadius: '16px', backgroundColor: 'rgba(20, 184, 166, 0.1)', color: '#0d9488', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                                        <HistoryOutlined style={{ fontSize: '24px' }} />
                                    </div>
                                    <Title level={4}>Maintenance Logging</Title>
                                    <Paragraph style={{ color: '#64748b' }}>Keep a serene record of every service and part replacement with an intuitive timeline.</Paragraph>
                                </Card>
                            </Col>

                            <Col xs={24} md={12} lg={8}>
                                <Card bordered={false} style={{ borderRadius: '24px', height: '100%', boxShadow: '0 4px 20px -2px rgba(236, 91, 19, 0.08)' }}>
                                    <div style={{ width: '56px', height: '56px', borderRadius: '16px', backgroundColor: 'rgba(236, 91, 19, 0.1)', color: '#ec5b13', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                                        <SafetyCertificateOutlined style={{ fontSize: '24px' }} />
                                    </div>
                                    <Title level={4}>Fuel Tracking</Title>
                                    <Paragraph style={{ color: '#64748b' }}>Monitor efficiency with minimalist visualizations and teal energy accents.</Paragraph>
                                </Card>
                            </Col>

                            <Col xs={24} md={12} lg={8}>
                                <Card bordered={false} style={{ borderRadius: '24px', height: '100%', boxShadow: '0 4px 20px -2px rgba(236, 91, 19, 0.08)' }}>
                                    <div style={{ width: '56px', height: '56px', borderRadius: '16px', backgroundColor: 'rgba(20, 184, 166, 0.1)', color: '#0d9488', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                                        <BellOutlined style={{ fontSize: '24px' }} />
                                    </div>
                                    <Title level={4}>Service Reminders</Title>
                                    <Paragraph style={{ color: '#64748b' }}>Gentle, non-intrusive nudges for oil changes, tire rotations, and safety inspections.</Paragraph>
                                </Card>
                            </Col>

                            <Col xs={24} md={12} lg={8}>
                                <Card bordered={false} style={{ borderRadius: '24px', height: '100%', boxShadow: '0 4px 20px -2px rgba(236, 91, 19, 0.08)' }}>
                                    <div style={{ width: '56px', height: '56px', borderRadius: '16px', backgroundColor: 'rgba(236, 91, 19, 0.1)', color: '#ec5b13', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                                        <FolderOpenOutlined style={{ fontSize: '24px' }} />
                                    </div>
                                    <Title level={4}>Document Hub</Title>
                                    <Paragraph style={{ color: '#64748b' }}>A secure, organized space for your registration, insurance, and warranty documents.</Paragraph>
                                </Card>
                            </Col>

                            <Col xs={24} md={12} lg={8}>
                                <Card bordered={false} style={{ borderRadius: '24px', height: '100%', boxShadow: '0 4px 20px -2px rgba(236, 91, 19, 0.08)' }}>
                                    <div style={{ width: '56px', height: '56px', borderRadius: '16px', backgroundColor: 'rgba(20, 184, 166, 0.1)', color: '#0d9488', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                                        <WarningOutlined style={{ fontSize: '24px' }} />
                                    </div>
                                    <Title level={4}>Warning Light Guide</Title>
                                    <Paragraph style={{ color: '#64748b' }}>Instant clarity on dashboard symbols with calming, plain-English explanations.</Paragraph>
                                </Card>
                            </Col>
                        </Row>
                    </div>
                </div>

                {/* CTA Section */}
                <div style={{ padding: '96px 40px', maxWidth: '1400px', margin: '0 auto' }}>
                    <div style={{ background: 'linear-gradient(135deg, #ec5b13 0%, #d3671aff 100%)', borderRadius: '48px', padding: '80px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                        <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '32px' }}>

                            <Title level={2} style={{ color: 'white', fontSize: '48px', fontWeight: 900, margin: 0, maxWidth: '600px' }}>
                                Take AutoPilot Zen with you
                            </Title>
                            <Paragraph style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '20px', maxWidth: '600px' }}>
                                Download our mobile app to manage your vehicle&apos;s health from anywhere. Serenity in your pocket, wherever the road leads.
                            </Paragraph>
                            <Space size="large" wrap style={{ justifyContent: 'center', display: 'flex' }}>
                                <Button size="large" icon={<AppleOutlined />} style={{ borderRadius: '16px', height: '56px', padding: '0 32px', fontWeight: 'bold' }}>
                                    App Store
                                </Button>
                                <Button type="primary" size="large" icon={<AndroidOutlined />} style={{ backgroundColor: '#0f172a', borderRadius: '16px', height: '56px', padding: '0 32px', fontWeight: 'bold' }}>
                                    Google Play
                                </Button>
                            </Space>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer style={{ backgroundColor: 'white', borderTop: '1px solid #f1f5f9', padding: '64px 40px' }}>
                <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '48px' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '32px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ec5b13' }}>
                            <SafetyCertificateOutlined style={{ fontSize: '24px' }} />
                            <Title level={5} style={{ margin: 0 }}>AutoPilot Zen</Title>
                        </div>

                        <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
                            <Link href="#" style={{ color: '#64748b' }}>Privacy Policy</Link>
                            <Link href="#" style={{ color: '#64748b' }}>Terms of Service</Link>
                            <Link href="#" style={{ color: '#64748b' }}>Cookies</Link>
                            <Link href="#" style={{ color: '#64748b' }}>Contact Support</Link>
                        </div>

                        <Space>
                            <Button shape="circle" icon={<GlobalOutlined />} style={{ border: 'none', backgroundColor: '#f8fafc', color: '#64748b' }} />
                            <Button shape="circle" icon={<ShareAltOutlined />} style={{ border: 'none', backgroundColor: '#f8fafc', color: '#64748b' }} />
                        </Space>
                    </div>

                    <div style={{ textAlign: 'center', color: '#94a3b8', fontSize: '12px' }}>
                        © 2024 AutoPilot Zen. Engineered for peace of mind.
                    </div>
                </div>
            </footer>
        </div>
    );
}
