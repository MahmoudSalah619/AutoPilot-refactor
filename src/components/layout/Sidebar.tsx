import React from 'react';
import Link from 'next/link';
import { Layout, Menu, Typography, Avatar, theme } from 'antd';
import {
    FormOutlined,
    DashboardOutlined,
    WarningOutlined,
    FolderOpenOutlined,
    BellOutlined,
    CustomerServiceOutlined,
    InfoCircleOutlined,
    HeartOutlined
} from '@ant-design/icons';

const { Sider } = Layout;
const { Title, Text } = Typography;

export default function Sidebar() {
    const {
        token: { colorBgContainer, colorPrimary, colorTextSecondary },
    } = theme.useToken();

    return (
        <Sider
            width={288}
            theme="light"
            style={{
                height: '100vh',
                position: 'sticky',
                top: 0,
                left: 0,
                overflow: 'auto',
                borderRight: '1px solid #f0f0f0',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <div style={{ padding: '32px' }}>
                {/* Logo */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: colorPrimary, marginBottom: '40px' }}>
                    <DashboardOutlined style={{ fontSize: '30px' }} />
                    <Title level={4} style={{ margin: 0, fontWeight: 'bold' }}>AutoPilot</Title>
                </div>

                {/* Maintenance Menu */}
                <div style={{ marginBottom: '48px' }}>
                    <Text type="secondary" style={{ fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', padding: '0 12px', display: 'block', marginBottom: '16px' }}>
                        Maintenance
                    </Text>
                    <Menu
                        mode="inline"
                        defaultSelectedKeys={['1']}
                        style={{ borderRight: 0 }}
                        items={[
                            {
                                key: '1',
                                icon: <FormOutlined />,
                                label: 'Maintenance Log',
                                style: { borderRadius: '12px', fontWeight: 500, margin: '4px 0' }
                            },
                            {
                                key: '2',
                                icon: <DashboardOutlined />,
                                label: 'Gas Consumption',
                                style: { borderRadius: '12px', fontWeight: 500, margin: '4px 0' }
                            },
                            {
                                key: '3',
                                icon: <WarningOutlined />,
                                label: 'Error Guide',
                                style: { borderRadius: '12px', fontWeight: 500, margin: '4px 0' }
                            },
                            {
                                key: '4',
                                icon: <FolderOpenOutlined />,
                                label: 'Vehicle Documents',
                                style: { borderRadius: '12px', fontWeight: 500, margin: '4px 0' }
                            },
                            {
                                key: '5',
                                icon: <BellOutlined />,
                                label: 'Service Reminders',
                                style: { borderRadius: '12px', fontWeight: 500, margin: '4px 0' }
                            },
                        ]}
                    />
                </div>

                {/* Support Menu */}
                <div>
                    <Text type="secondary" style={{ fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', padding: '0 12px', display: 'block', marginBottom: '16px' }}>
                        Support
                    </Text>
                    <Menu
                        mode="inline"
                        style={{ borderRight: 0 }}
                        items={[
                            {
                                key: '6',
                                icon: <CustomerServiceOutlined />,
                                label: 'Contact Us',
                                style: { borderRadius: '12px', fontWeight: 500, margin: '4px 0' }
                            },
                            {
                                key: '7',
                                icon: <InfoCircleOutlined />,
                                label: 'About Us',
                                style: { borderRadius: '12px', fontWeight: 500, margin: '4px 0' }
                            },
                            {
                                key: '8',
                                icon: <HeartOutlined />,
                                label: 'Donate',
                                style: { borderRadius: '12px', fontWeight: 500, margin: '4px 0' }
                            },
                        ]}
                    />
                </div>
            </div>

            {/* User Footer Bottom Element attached within Sider content directly acting like flex-1 bottom */}
            <div style={{ marginTop: 'auto', padding: '32px', borderTop: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Avatar size={40} style={{ backgroundColor: 'rgba(236, 91, 19, 0.2)', color: colorPrimary, fontWeight: 'bold' }}>JD</Avatar>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <Text strong style={{ fontSize: '14px' }}>Jane Doe</Text>
                    <Text type="secondary" style={{ fontSize: '12px' }}>Pro Member</Text>
                </div>
            </div>
        </Sider>
    );
}
