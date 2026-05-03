'use client';

import React from 'react';
import { Layout, Input, Space, Badge, Avatar, Button } from 'antd';
import { SearchOutlined, BellOutlined } from '@ant-design/icons';
import { useAuthStore } from '@/store/useAuthStore';
import styles from './styles.module.scss';
import { COLORS } from '@/constants/colors';
import clsx from 'clsx';

const { Header } = Layout;

export default function Navbar() {
    const logout = useAuthStore((state) => state.logout);
    const user = useAuthStore((state) => state.user);

    return (
        <Header className={styles.header}>
            {/* Mobile Logo */}
            <div className="md:hidden text-xl font-bold text-[#EC5B13] font-domine">AutoPilot Zen</div>

            {/* Search Bar */}
            <div className={clsx(styles.searchBar, "hidden md:flex")}>
                <SearchOutlined className={styles.searchIcon} />
                <Input
                    placeholder="Search maintenance history..."
                    variant="borderless"
                    className={styles.searchInput}
                />
            </div>

            {/* Right Tools & User Info */}
            <div className={styles.rightTools}>
                <Badge dot color={COLORS.primary}>
                    <Button
                        type="text"
                        icon={<BellOutlined className={styles.bellIcon} />}
                        className={styles.bellButton}
                    />
                </Badge>

                <div className={styles.divider}></div>

                <Space className={styles.logoutSpace} onClick={() => logout()}>
                    {user?.avatarUrl ? (
                        <Avatar size={36} src={user.avatarUrl} className={styles.userAvatar} />
                    ) : (
                        <Avatar size={36} className={styles.defaultAvatar}>{user?.name?.[0] || 'U'}</Avatar>
                    )}
                    <span className={styles.logoutText}>(Logout)</span>
                </Space>
            </div>
        </Header>
    );
}
