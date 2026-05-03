import React from 'react';
import Link from 'next/link';
import { Layout, Menu, Typography, Avatar } from 'antd';
import {
    FormOutlined,
    DashboardOutlined,
    WarningOutlined,
    FolderOpenOutlined,
    BellOutlined,
    CustomerServiceOutlined,
    InfoCircleOutlined,
    HeartOutlined,
    HomeOutlined,
    UserOutlined
} from '@ant-design/icons';
import styles from './Sidebar.module.css';
import { useProfileStore } from '@/store/useProfileStore';


const { Sider } = Layout;
const { Title, Text } = Typography;

export default function Sidebar() {
    const { user } = useProfileStore();
    return (
        <Sider
            width={288}
            theme="light"
            className={styles.sider}
        >
            <div className={styles.sidebarContainer}>
                {/* Logo */}
                <div className={styles.logoContainer}>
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
                        defaultSelectedKeys={['0']}
                        className={styles.menu}
                        items={[
                            {
                                key: '0',
                                icon: <HomeOutlined />,
                                label: <Link href="/dashboard" className={styles.menuLink}>Dashboard</Link>,
                                className: styles.menuItem,
                            },
                            {
                                key: '1',
                                icon: <FormOutlined />,
                                label: <Link href="/maintenance-log" className={styles.menuLink}>Maintenance Log</Link>,
                                className: styles.menuItem,
                            },
                            {
                                key: '2',
                                icon: <DashboardOutlined />,
                                label: <Link href="/gas-consumption" className={styles.menuLink}>Gas Consumption</Link>,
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
                                label: <Link href="/service-reminders" className={styles.menuLink}>Service Reminders</Link>,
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
                            {
                                key: '9',
                                icon: <UserOutlined />,
                                label: <Link href="/profile" className={styles.menuLink}>Profile</Link>,
                                className: styles.menuItem,
                            },
                        ]}
                    />
                </div>
            </div>


            {/* User Footer Bottom Element attached within Sider content directly acting like flex-1 bottom */}
            <Link href="/profile" className={styles.footerLink}>
                <div className={styles.footer}>
                    <Avatar size={40} className={styles.avatar}>
                        {user.fullName ? user.fullName[0] : 'U'}
                    </Avatar>
                    <div className={styles.userInfo}>
                        <Text strong className={styles.userName}>{user.fullName}</Text>
                        <Text type="secondary" className={styles.userRole}>Pro Member</Text>
                    </div>
                </div>
            </Link>
        </Sider>

    );
}

