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
            <Layout style={{ backgroundColor: '#f8f6f6', display: 'flex', flexDirection: 'column' }}>
                <Navbar />
                <Layout.Content style={{ flex: 1, padding: '0', overflowY: 'auto' }}>
                    <div className="w-full h-full">
                        {children}
                    </div>
                </Layout.Content>
            </Layout>
        </Layout>
    );
}
