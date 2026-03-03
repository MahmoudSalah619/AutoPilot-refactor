'use client';

import React from 'react';
import { Layout } from 'antd';
import Sidebar from '@/components/layout/Sidebar';
import Navbar from '@/components/layout/Navbar';

export default function MainLayout({ children }: { children: React.ReactNode }) {
    // Encapsulates the dashboard view inside the persistent layout components
    return (
        <Layout style={{ minHeight: '100vh', flexDirection: 'row' }}>
            <Sidebar />
            <Layout style={{ backgroundColor: '#f8fafc', display: 'flex', flexDirection: 'column' }}>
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
