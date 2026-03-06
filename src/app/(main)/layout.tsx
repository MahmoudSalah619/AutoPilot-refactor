'use client';

import React from 'react';
import { Layout } from 'antd';
import Sidebar from '@/components/layout/Sidebar';
import Navbar from '@/components/layout/Navbar';
import { COLORS } from '@/constants/colors';

export default function MainLayout({ children }: { children: React.ReactNode }) {
    // Encapsulates the dashboard view inside the persistent layout components
    return (
        <Layout style={{ minHeight: '100vh', flexDirection: 'row' }}>
            <Sidebar />
            <Layout style={{ backgroundColor: COLORS.background.subtle, display: 'flex', flexDirection: 'column' }}>
                <Navbar />
                <Layout.Content style={{ flex: 1, padding: '40px', overflowY: 'auto' }}>
                    <div style={{ margin: '0 auto' }}>
                        {children}
                    </div>
                </Layout.Content>
            </Layout>
        </Layout>
    );
}
