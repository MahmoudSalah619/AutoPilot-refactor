'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Input, Form, Typography, Space, Divider } from 'antd';
import {
    SafetyCertificateOutlined,
    MailOutlined,
    LockOutlined,
    EyeInvisibleOutlined,
    EyeTwoTone,
    GoogleOutlined
} from '@ant-design/icons';
import { useAuthStore } from '@/store/useAuthStore';
import loginBg from "@/../src/assets/login_bg.png";
import { COLORS } from '@/constants/colors';

const { Title, Text, Paragraph } = Typography;

export default function LoginPage() {
    const router = useRouter();
    const login = useAuthStore((state) => state.login);
    const [loading, setLoading] = useState(false);

    const onFinish = async (values: any) => {
        setLoading(true);
        try {
            await login(values);
            router.push('/dashboard');
        } catch (error) {
            console.error('Login failed', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ position: 'relative', width: '100vw', minHeight: '100vh', overflow: 'hidden', backgroundColor: '#0f172a' }}>
            {/* Background Image Layer */}
            <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
                <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0, 0, 0, 0.3)', zIndex: 10 }}></div>
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        backgroundImage: `url(${loginBg.src})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        transform: 'scale(1.05)',
                        filter: 'blur(8px)'
                    }}
                ></div>
            </div>

            {/* Main Content */}
            <div style={{ position: 'relative', zIndex: 20, minHeight: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
                <div style={{
                    width: '100%',
                    maxWidth: '480px',
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    backdropFilter: 'blur(24px)',
                    borderRadius: '32px',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    overflow: 'hidden'
                }}>
                    <div style={{ padding: '48px', display: 'flex', flexDirection: 'column', gap: '32px' }}>

                        {/* Header */}
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '16px' }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '56px',
                                height: '56px',
                                backgroundColor: COLORS.primary,
                                color: 'white',
                                borderRadius: '16px',
                                boxShadow: '0 10px 15px -3px rgba(236, 91, 19, 0.3)'
                            }}>
                                <SafetyCertificateOutlined style={{ fontSize: '24px' }} />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                <Title level={3} style={{ margin: 0, fontWeight: 'bold' }}>AutoPilot Zen</Title>
                                <Text type="secondary" style={{ fontWeight: 500 }}>Simplify your journey with calm automation.</Text>
                            </div>
                        </div>

                        <Divider style={{ margin: '0' }} />

                        {/* Form Section */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                            <div style={{ textAlign: 'center' }}>
                                <Title level={2} style={{ margin: 0, fontWeight: 'bold' }}>Welcome Back</Title>
                            </div>

                            <Form
                                name="login"
                                layout="vertical"
                                onFinish={onFinish}
                                requiredMark={false}
                                style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
                            >
                                <Form.Item
                                    label={<Text strong style={{ color: '#334155' }}>Email Address</Text>}
                                    name="email"
                                    rules={[{ required: true, message: 'Please input your email!' }]}
                                    style={{ marginBottom: '16px' }}
                                >
                                    <Input
                                        prefix={<MailOutlined style={{ color: COLORS.text.placeholder }} />}
                                        placeholder="name@company.com"
                                        size="large"
                                        style={{ borderRadius: '12px', padding: '12px 16px', backgroundColor: 'rgba(255, 255, 255, 0.5)' }}
                                    />
                                </Form.Item>

                                <Form.Item
                                    label={
                                        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                                            <Text strong style={{ color: '#334155' }}>Password</Text>
                                            <a href="#" style={{ fontSize: '12px', fontWeight: 'bold', color: COLORS.primary }}>Forgot password?</a>
                                        </div>
                                    }
                                    name="password"
                                    rules={[{ required: true, message: 'Please input your password!' }]}
                                    style={{ marginBottom: '24px' }}
                                >
                                    <Input.Password
                                        prefix={<LockOutlined style={{ color: COLORS.text.placeholder }} />}
                                        placeholder="••••••••"
                                        size="large"
                                        iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                                        style={{ borderRadius: '12px', padding: '12px 16px', backgroundColor: 'rgba(255, 255, 255, 0.5)' }}
                                    />
                                </Form.Item>

                                <Form.Item style={{ marginBottom: 0 }}>
                                    <Button
                                        type="primary"
                                        htmlType="submit"
                                        size="large"
                                        loading={loading}
                                        block
                                        style={{
                                            backgroundColor: COLORS.primary,
                                            height: '56px',
                                            borderRadius: '12px',
                                            fontWeight: 'bold',
                                            boxShadow: '0 10px 15px -3px rgba(236, 91, 19, 0.25)'
                                        }}
                                    >
                                        Log In
                                    </Button>
                                </Form.Item>
                            </Form>

                            <Divider style={{ margin: '8px 0', borderColor: COLORS.border.light, color: COLORS.text.placeholder, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 'bold' }}>Or</Divider>

                            <Button
                                size="large"
                                block
                                icon={<GoogleOutlined style={{ color: '#ea4335' }} />}
                                style={{ height: '52px', borderRadius: '12px', fontWeight: 600, color: '#334155', backgroundColor: 'rgba(255, 255, 255, 0.5)' }}
                            >
                                Sign in with Google
                            </Button>
                        </div>

                        {/* Footer */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                            <Paragraph style={{ textAlign: 'center', color: COLORS.text.muted, margin: 0 }}>
                                Don&apos;t have an account? <a href="/signup" style={{ color: COLORS.primary, fontWeight: 'bold' }}>Sign Up</a>
                            </Paragraph>
                            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', fontSize: '11px', fontWeight: 500, color: COLORS.text.placeholder, textTransform: 'uppercase', letterSpacing: '1px' }}>
                                <a href="#" style={{ color: 'inherit' }}>Privacy Policy</a>
                                <span style={{ opacity: 0.3 }}>•</span>
                                <a href="#" style={{ color: 'inherit' }}>Terms of Service</a>
                                <span style={{ opacity: 0.3 }}>•</span>
                                <a href="#" style={{ color: 'inherit' }}>Help Center</a>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Quote overlay */}
                <div style={{ display: 'none', position: 'absolute', bottom: '48px', left: '48px', maxWidth: '384px' }} className="lg-quote">
                    <blockquote style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '18px', fontWeight: 500, fontStyle: 'italic', lineHeight: 1.6 }}>
                        "Automation isn't just about speed, it's about reclaiming your peace of mind."
                    </blockquote>
                </div>
            </div>
            {/* Minimal CSS for large screen quote */}
            <style dangerouslySetInnerHTML={{
                __html: `
      @media (min-width: 1024px) {
        .lg-quote { display: block !important; }
      }
    `}} />
        </div>
    );
}
