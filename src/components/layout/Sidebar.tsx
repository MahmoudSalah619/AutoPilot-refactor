import React from 'react';
import Link from 'next/link';
import styles from './styles.module.scss';
import { Layout, Menu, Typography, Avatar, theme } from 'antd';
import {
    FormOutlined,
    DashboardOutlined,
    WarningOutlined,
    FolderOpenOutlined,
    BellOutlined,
    CustomerServiceOutlined,
    InfoCircleOutlined,
    HeartOutlined,
    HomeOutlined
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
            className={styles.sider}
        >
            <div className={styles.sidebarContainer}>
                {/* Logo */}
                <div className={styles.logoContainer} style={{ color: colorPrimary }}>
                    <DashboardOutlined className={styles.logoIcon} />
                    <Title level={4} className={styles.logoText}>AutoPilot</Title>
                </div>

                {/* Maintenance Menu */}
                <div className={styles.menuContainer}>
                    <Text type="secondary" className={styles.sectionTitle}>
                        Maintenance
                    </Text>
                    <Menu
                        mode="inline"
                        defaultSelectedKeys={['1']}
                        className={styles.menu}
                        items={[
                            {
                                key: '0',
                                icon: <HomeOutlined />,
                                label: 'Dashboard',
                                className: styles.menuItem,
                            },
                            {
                                key: '1',
                                icon: <FormOutlined />,
                                label: 'Maintenance Log',
                                className: styles.menuItem,
                            },
                            {
                                key: '2',
                                icon: <DashboardOutlined />,
                                label: 'Gas Consumption',
                                className: styles.menuItem,
                            },
                            {
                                key: '3',
                                icon: <WarningOutlined />,
                                label: 'Error Guide',
                                className: styles.menuItem,
                            },
                            {
                                key: '4',
                                icon: <FolderOpenOutlined />,
                                label: 'Vehicle Documents',
                                className: styles.menuItem,
                            },
                            {
                                key: '5',
                                icon: <BellOutlined />,
                                label: 'Service Reminders',
                                className: styles.menuItem,
                            },
                        ]}
                    />
                </div>

                {/* Support Menu */}
                <div>
                    <Text type="secondary" className={styles.sectionTitle}>
                        Support
                    </Text>
                    <Menu
                        mode="inline"
                        className={styles.menu}
                        items={[
                            {
                                key: '6',
                                icon: <CustomerServiceOutlined />,
                                label: 'Contact Us',
                                className: styles.menuItem,
                            },
                            {
                                key: '7',
                                icon: <InfoCircleOutlined />,
                                label: 'About Us',
                                className: styles.menuItem,
                            },
                            {
                                key: '8',
                                icon: <HeartOutlined />,
                                label: 'Donate',
                                className: styles.menuItem,
                            },
                        ]}
                    />
                </div>
            </div>

            {/* User Footer Bottom Element attached within Sider content directly acting like flex-1 bottom */}
            <div className={styles.footer}>
                <Avatar size={40} className={styles.avatar} style={{ color: colorPrimary }}>JD</Avatar>
                <div className={styles.userInfo}>
                    <Text strong className={styles.userName}>Jane Doe</Text>
                    <Text type="secondary" className={styles.userRole}>Pro Member</Text>
                </div>
            </div>
        </Sider>
    );
}
