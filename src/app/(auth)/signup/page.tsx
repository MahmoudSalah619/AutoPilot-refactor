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
import styles from './signup.module.css';
import { Controller, useForm } from 'react-hook-form';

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
        <div className={styles.pageWrapper}>
            {/* Background Image Layer */}
            <div className={styles.bgLayer}>
                <div className={styles.overlay}></div>
                <div
                    className={styles.bgImage}
                    style={{ backgroundImage: `url(${loginBg.src})` }}
                ></div>
            </div>

            {/* Main Content */}
            <div className={styles.contentWrapper}>
                <div className={styles.formCard}>
                    <div className={styles.cardInner}>

                        {/* Header */}
                        <div className={styles.header}>
                            <div className={styles.logoIconWrapper}>
                                <SafetyCertificateOutlined className={styles.logoIcon} />
                            </div>
                            <div className={styles.headerTextContainer}>
                                <Title level={3} className={styles.brandTitle}>AutoPilot Zen</Title>
                                <Text type="secondary" className={styles.brandSubtitle}>Simplify your journey with calm automation.</Text>
                            </div>
                        </div>

                        <Divider className={styles.divider} />

                        {/* Form Section */}
                        <div className={styles.formSection}>
                            <div className={styles.formTitleContainer}>
                                <Title level={2} className={styles.formTitle}>Create Account</Title>
                            </div>

                            {error && <Alert message={error} type="error" showIcon closable onClose={() => setError(null)} />}

                            <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>

                                <div className={styles.inputGroup}>
                                    <Text strong className={styles.label}>Full Name</Text>
                                    <Controller
                                        name="name"
                                        control={control}
                                        rules={{ required: 'Please enter your full name' }}
                                        render={({ field }) => (
                                            <Input
                                                {...field}
                                                prefix={<UserOutlined className={styles.inputIcon} />}
                                                placeholder="John Doe"
                                                size="large"
                                                status={errors.name ? 'error' : ''}
                                                className={styles.input}
                                            />
                                        )}
                                    />
                                    {errors.name && <Text type="danger" className={styles.errorText}>{errors.name.message}</Text>}
                                </div>

                                <div className={styles.inputGroup}>
                                    <Text strong className={styles.label}>Email Address</Text>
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
                                                prefix={<MailOutlined className={styles.inputIcon} />}
                                                placeholder="name@company.com"
                                                size="large"
                                                status={errors.email ? 'error' : ''}
                                                className={styles.input}
                                            />
                                        )}
                                    />
                                    {errors.email && <Text type="danger" className={styles.errorText}>{errors.email.message}</Text>}
                                </div>

                                <div className={styles.inputGroup}>
                                    <Text strong className={styles.label}>Password</Text>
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
                                                prefix={<LockOutlined className={styles.inputIcon} />}
                                                placeholder="••••••••"
                                                size="large"
                                                status={errors.password ? 'error' : ''}
                                                iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                                                className={styles.input}
                                            />
                                        )}
                                    />
                                    {errors.password && <Text type="danger" className={styles.errorText}>{errors.password.message}</Text>}
                                </div>

                                <div className={styles.inputGroup}>
                                    <Text strong className={styles.label}>Confirm Password</Text>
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
                                                prefix={<LockOutlined className={styles.inputIcon} />}
                                                placeholder="••••••••"
                                                size="large"
                                                status={errors.confirmPassword ? 'error' : ''}
                                                iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                                                className={styles.input}
                                            />
                                        )}
                                    />
                                    {errors.confirmPassword && <Text type="danger" className={styles.errorText}>{errors.confirmPassword.message}</Text>}
                                </div>

                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    size="large"
                                    loading={loading}
                                    block
                                    className={styles.submitButton}
                                >
                                    Sign Up
                                </Button>
                            </form>

                            <Divider className={styles.socialDivider}>Or</Divider>


                            <Button
                                size="large"
                                block
                                icon={<GoogleOutlined className={styles.googleIcon} />}
                                onClick={() => onSubmit({ email: 'google-user@example.com', name: 'Google User' })}
                                className={styles.googleButton}
                            >
                                Sign up with Google
                            </Button>
                        </div>

                        {/* Footer */}
                        <div className={styles.footer}>
                            <Paragraph className={styles.loginPrompt}>
                                Already have an account? <a href="/login" className={styles.loginLink}>Log In</a>
                            </Paragraph>
                            <div className={styles.linksContainer}>
                                <a href="#" className={styles.footerLink}>Privacy Policy</a>
                                <span className={styles.bullet}>•</span>
                                <a href="#" className={styles.footerLink}>Terms of Service</a>
                                <span className={styles.bullet}>•</span>
                                <a href="#" className={styles.footerLink}>Help Center</a>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Quote overlay */}
                <div className={styles.quoteWrapper}>
                    <blockquote className={styles.quote}>
                        "Automation isn't just about speed, it's about reclaiming your peace of mind."
                    </blockquote>
                </div>
            </div>
        </div>
    );
}

