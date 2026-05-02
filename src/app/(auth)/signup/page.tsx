'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Input, Typography, Space, Divider, Alert } from 'antd';
import {
    SafetyCertificateOutlined,
    MailOutlined,
    LockOutlined,
    UserOutlined,
    EyeInvisibleOutlined,
    EyeTwoTone,
    GoogleOutlined
} from '@ant-design/icons';
import { useAuthStore } from '@/store/useAuthStore';
import loginBg from "@/../src/assets/login_bg.png";
import { COLORS } from '@/constants/colors';
import { useForm, Controller } from 'react-hook-form';

const { Title, Text, Paragraph } = Typography;

export default function SignupPage() {
    const router = useRouter();
    const signup = useAuthStore((state) => state.signup);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const { control, handleSubmit, watch, formState: { errors } } = useForm({
        defaultValues: {
            name: '',
            email: '',
            password: '',
            confirmPassword: ''
        }
    });

    const password = watch('password');

    const onSubmit = async (values: any) => {
        setLoading(true);
        setError(null);
        try {
            await signup(values);
            router.push('/dashboard');
        } catch (err: any) {
            setError(err.message || 'Signup failed');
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
                                <Title level={2} style={{ margin: 0, fontWeight: 'bold' }}>Create Account</Title>
                            </div>

                            {error && <Alert message={error} type="error" showIcon closable onClose={() => setError(null)} />}

                            <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    <Text strong style={{ color: '#334155' }}>Full Name</Text>
                                    <Controller
                                        name="name"
                                        control={control}
                                        rules={{ required: 'Please enter your full name' }}
                                        render={({ field }) => (
                                            <Input
                                                {...field}
                                                prefix={<UserOutlined style={{ color: COLORS.text.placeholder }} />}
                                                placeholder="John Doe"
                                                size="large"
                                                status={errors.name ? 'error' : ''}
                                                style={{ borderRadius: '12px', padding: '12px 16px', backgroundColor: 'rgba(255, 255, 255, 0.5)' }}
                                            />
                                        )}
                                    />
                                    {errors.name && <Text type="danger" style={{ fontSize: '12px' }}>{errors.name.message}</Text>}
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    <Text strong style={{ color: '#334155' }}>Email Address</Text>
                                    <Controller
                                        name="email"
                                        control={control}
                                        rules={{ 
                                            required: 'Please enter your email',
                                            pattern: {
                                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                message: "Invalid email address"
                                            }
                                        }}
                                        render={({ field }) => (
                                            <Input
                                                {...field}
                                                prefix={<MailOutlined style={{ color: COLORS.text.placeholder }} />}
                                                placeholder="name@company.com"
                                                size="large"
                                                status={errors.email ? 'error' : ''}
                                                style={{ borderRadius: '12px', padding: '12px 16px', backgroundColor: 'rgba(255, 255, 255, 0.5)' }}
                                            />
                                        )}
                                    />
                                    {errors.email && <Text type="danger" style={{ fontSize: '12px' }}>{errors.email.message}</Text>}
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    <Text strong style={{ color: '#334155' }}>Password</Text>
                                    <Controller
                                        name="password"
                                        control={control}
                                        rules={{ 
                                            required: 'Please enter a password',
                                            minLength: { value: 8, message: 'Password must be at least 8 characters' }
                                        }}
                                        render={({ field }) => (
                                            <Input.Password
                                                {...field}
                                                prefix={<LockOutlined style={{ color: COLORS.text.placeholder }} />}
                                                placeholder="••••••••"
                                                size="large"
                                                status={errors.password ? 'error' : ''}
                                                iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                                                style={{ borderRadius: '12px', padding: '12px 16px', backgroundColor: 'rgba(255, 255, 255, 0.5)' }}
                                            />
                                        )}
                                    />
                                    {errors.password && <Text type="danger" style={{ fontSize: '12px' }}>{errors.password.message}</Text>}
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    <Text strong style={{ color: '#334155' }}>Confirm Password</Text>
                                    <Controller
                                        name="confirmPassword"
                                        control={control}
                                        rules={{ 
                                            required: 'Please confirm your password',
                                            validate: (value) => value === password || 'Passwords do not match'
                                        }}
                                        render={({ field }) => (
                                            <Input.Password
                                                {...field}
                                                prefix={<LockOutlined style={{ color: COLORS.text.placeholder }} />}
                                                placeholder="••••••••"
                                                size="large"
                                                status={errors.confirmPassword ? 'error' : ''}
                                                iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                                                style={{ borderRadius: '12px', padding: '12px 16px', backgroundColor: 'rgba(255, 255, 255, 0.5)' }}
                                            />
                                        )}
                                    />
                                    {errors.confirmPassword && <Text type="danger" style={{ fontSize: '12px' }}>{errors.confirmPassword.message}</Text>}
                                </div>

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
                                        boxShadow: '0 10px 15px -3px rgba(236, 91, 19, 0.25)',
                                        marginTop: '8px'
                                    }}
                                >
                                    Sign Up
                                </Button>
                            </form>

                            <Divider style={{ margin: '8px 0', borderColor: COLORS.border.light, color: COLORS.text.placeholder, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 'bold' }}>Or</Divider>

                            <Button
                                size="large"
                                block
                                icon={<GoogleOutlined style={{ color: '#ea4335' }} />}
                                onClick={() => onSubmit({ email: 'google-user@example.com', name: 'Google User' })}
                                style={{ height: '52px', borderRadius: '12px', fontWeight: 600, color: '#334155', backgroundColor: 'rgba(255, 255, 255, 0.5)' }}
                            >
                                Sign up with Google
                            </Button>
                        </div>

                        {/* Footer */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                            <Paragraph style={{ textAlign: 'center', color: COLORS.text.muted, margin: 0 }}>
                                Already have an account? <a href="/login" style={{ color: COLORS.primary, fontWeight: 'bold' }}>Log In</a>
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
