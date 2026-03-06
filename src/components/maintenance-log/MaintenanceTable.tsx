'use client';

import React, { useState } from 'react';
import { Card, Table, Typography, Button, Space } from 'antd';
import { DeleteOutlined, EditOutlined, ToolOutlined, SettingOutlined, WarningOutlined } from '@ant-design/icons';
import { MaintenanceRecord } from '@/types';
import EmptyState from '@/components/ui/EmptyState';
import StatusBadge from '@/components/ui/StatusBadge';
import { COLORS } from '@/constants/colors';

const { Title } = Typography;

interface MaintenanceTableProps {
    initialRecords: MaintenanceRecord[];
}

const IconMapper: Record<string, React.ReactNode> = {
    ToolOutlined: <ToolOutlined />,
    SettingOutlined: <SettingOutlined />,
    WarningOutlined: <WarningOutlined />,
};

export default function MaintenanceTable({ initialRecords }: MaintenanceTableProps) {
    const [records, setRecords] = useState<MaintenanceRecord[]>(initialRecords);

    const handleDelete = (id: string) => {
        setRecords(prev => prev.filter(r => r.id !== id));
    };

    if (records.length === 0) {
        return <EmptyState message="No maintenance records found." />;
    }

    const columns = [
        {
            title: 'Service',
            dataIndex: 'service',
            key: 'service',
            render: (text: string, record: MaintenanceRecord) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                        backgroundColor: `${record.iconColor}20`,
                        color: record.iconColor,
                        width: '32px', height: '32px', borderRadius: '8px',
                        display: 'flex', justifyContent: 'center', alignItems: 'center'
                    }}>
                        {IconMapper[record.iconName] || <SettingOutlined />}
                    </div>
                    <span style={{ fontWeight: '600' }}>{text}</span>
                </div>
            ),
        },
        {
            title: 'Date',
            dataIndex: 'date',
            key: 'date',
        },
        {
            title: 'Odometer',
            dataIndex: 'kilometers',
            key: 'kilometers',
            render: (val: number) => `${val.toLocaleString()} km`,
        },
        {
            title: 'Interval',
            dataIndex: 'intervalKm',
            key: 'intervalKm',
            render: (val: number) => `Every ${val.toLocaleString()} km`,
        },
        {
            title: 'Cost',
            dataIndex: 'costEGP',
            key: 'costEGP',
            render: (val: number) => `EGP ${val.toLocaleString()}`,
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status: any) => <StatusBadge status={status} />,
        },
        {
            title: '',
            key: 'actions',
            align: 'right' as const,
            // Simplified for React: always show buttons (CSS group-hover requires stylesheets)
            render: (_: any, record: MaintenanceRecord) => (
                <Space size="middle">
                    <Button type="text" icon={<EditOutlined />} style={{ color: COLORS.text.secondary }} />
                    <Button type="text" danger icon={<DeleteOutlined />} onClick={() => handleDelete(record.id)} />
                </Space>
            ),
        },
    ];

    return (
        <Card variant="outlined" style={{ borderRadius: '16px', overflow: 'hidden' }} bodyStyle={{ padding: 0 }}>
            <div style={{ padding: '24px', borderBottom: `1px solid ${COLORS.border.default}` }}>
                <Title level={4} style={{ margin: 0, fontWeight: 'bold' }}>Service History</Title>
            </div>
            <Table
                dataSource={records}
                columns={columns}
                rowKey="id"
                pagination={false}
                style={{ borderTop: 'none' }}
            />
        </Card>
    );
}
