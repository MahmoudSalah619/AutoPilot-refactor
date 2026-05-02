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
import styles from './login.module.css';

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
                                <Title level={2} className={styles.formTitle}>Welcome Back</Title>
                            </div>

                            <Form
                                name="login"
                                layout="vertical"
                                onFinish={onFinish}
                                requiredMark={false}
                                className={styles.form}
                            >
                                <Form.Item
                                    label={<Text strong className={styles.label}>Email Address</Text>}
                                    name="email"
                                    rules={[{ required: true, message: 'Please input your email!' }]}
                                    className={styles.emailFormItem}
                                >
                                    <Input
                                        prefix={<MailOutlined className={styles.inputIcon} />}
                                        placeholder="name@company.com"
                                        size="large"
                                        className={styles.input}
                                    />
                                </Form.Item>

                                <Form.Item
                                    label={
                                        <div className={styles.labelContainer}>
                                            <Text strong className={styles.label}>Password</Text>
                                            <a href="#" className={styles.forgotLink}>Forgot password?</a>
                                        </div>
                                    }
                                    name="password"
                                    rules={[{ required: true, message: 'Please input your password!' }]}
                                    className={styles.passwordFormItem}
                                >
                                    <Input.Password
                                        prefix={<LockOutlined className={styles.inputIcon} />}
                                        placeholder="••••••••"
                                        size="large"
                                        iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                                        className={styles.input}
                                    />
                                </Form.Item>

                                <Form.Item className={styles.submitFormItem}>
                                    <Button
                                        type="primary"
                                        htmlType="submit"
                                        size="large"
                                        loading={loading}
                                        block
                                        className={styles.submitButton}
                                    >
                                        Log In
                                    </Button>
                                </Form.Item>
                            </Form>

                            <Divider className={styles.socialDivider}>Or</Divider>


                            <Button
                                size="large"
                                block
                                icon={<GoogleOutlined className={styles.googleIcon} />}
                                className={styles.googleButton}
                            >
                                Sign in with Google
                            </Button>
                        </div>

                        {/* Footer */}
                        <div className={styles.footer}>
                            <Paragraph className={styles.signupPrompt}>
                                Don&apos;t have an account? <a href="/signup" className={styles.signupLink}>Sign Up</a>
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

