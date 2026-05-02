'use client';

import React, { useState } from 'react';
import { Card, Table, Typography, Button, Space } from 'antd';
import { DeleteOutlined, EditOutlined, ToolOutlined, SettingOutlined, WarningOutlined } from '@ant-design/icons';
import { MaintenanceRecord } from '@/types';
import EmptyState from '@/components/ui/EmptyState';
import StatusBadge from '@/components/ui/StatusBadge';
import styles from './MaintenanceTable.module.css';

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
                <div className={styles.serviceColumn}>
                    <div 
                        className={styles.iconWrapper}
                        style={{
                            backgroundColor: `${record.iconColor}20`,
                            color: record.iconColor,
                        }}
                    >
                        {IconMapper[record.iconName] || <SettingOutlined />}
                    </div>
                    <span className={styles.serviceText}>{text}</span>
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
                    <Button type="text" icon={<EditOutlined />} className={styles.editButton} />
                    <Button type="text" danger icon={<DeleteOutlined />} onClick={() => handleDelete(record.id)} />
                </Space>
            ),
        },
    ];

    return (
        <Card variant="outlined" className={styles.card}>
            <div className={styles.header}>
                <Title level={4} className={styles.title}>Service History</Title>
            </div>
            <Table
                dataSource={records}
                columns={columns}
                rowKey="id"
                pagination={false}
                className={styles.table}
            />
        </Card>
    );
}

