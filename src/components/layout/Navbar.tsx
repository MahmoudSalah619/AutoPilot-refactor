'use client';

import React from 'react';
import { Layout, Input, Space, Badge, Avatar, Button } from 'antd';
import { SearchOutlined, BellOutlined } from '@ant-design/icons';
import { useAuthStore } from '@/store/useAuthStore';

const { Header } = Layout;

export default function Navbar() {
    const logout = useAuthStore((state) => state.logout);
    const user = useAuthStore((state) => state.user);

    return (
        <Header
            style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '24px 40px',
                backgroundColor: '#ffffff',
                borderBottom: '1px solid #f0f0f0',
                height: 'auto',
            }}
        >
            {/* Search Bar */}
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    backgroundColor: '#f1f5f9',
                    padding: '8px 16px',
                    borderRadius: '12px',
                    width: '384px',
                }}
            >
                <SearchOutlined style={{ color: '#94a3b8' }} />
                <Input
                    placeholder="Search maintenance history..."
                    variant="borderless"
                    style={{ padding: 0, backgroundColor: 'transparent' }}
                />
            </div>

            {/* Right Tools & User Info */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                <Badge dot color="#ec5b13">
                    <Button
                        type="text"
                        icon={<BellOutlined style={{ fontSize: '20px', color: '#64748b' }} />}
                        style={{ width: '40px', height: '40px', borderRadius: '8px' }}
                    />
                </Badge>

                <div style={{ height: '32px', width: '1px', backgroundColor: '#e2e8f0' }}></div>

                <Space style={{ cursor: 'pointer' }} onClick={() => logout()}>
                    {user?.avatarUrl ? (
                        <Avatar size={36} src={user.avatarUrl} style={{ border: '1px solid #e2e8f0' }} />
                    ) : (
                        <Avatar size={36} style={{ backgroundColor: '#ec5b13' }}>{user?.name?.[0] || 'U'}</Avatar>
                    )}
                    <span style={{ fontSize: '12px', color: '#94a3b8', marginLeft: '4px' }}>(Logout)</span>
                </Space>
            </div>
        </Header>
    );
}
