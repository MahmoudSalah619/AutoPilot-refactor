'use client';

import React from 'react';
import { Card, Table, Typography, Button, Dropdown } from 'antd';
import { MoreOutlined, EditOutlined, DeleteOutlined, FileDoneOutlined, SettingOutlined, ThunderboltOutlined, BellOutlined } from '@ant-design/icons';
import { ServiceReminder } from '@/types';
import EmptyState from '@/components/ui/EmptyState';
import StatusBadge from '@/components/ui/StatusBadge';
import styles from './RemindersTable.module.css';

const { Title, Text } = Typography;

interface RemindersTableProps {
    reminders: ServiceReminder[];
    onDelete: (id: string) => void;
}

const IconMapper: Record<string, React.ReactNode> = {
    FileDoneOutlined: <FileDoneOutlined />,
    SettingOutlined: <SettingOutlined />,
    ThunderboltOutlined: <ThunderboltOutlined />,
    BellOutlined: <BellOutlined />,
};

export default function RemindersTable({ reminders, onDelete }: RemindersTableProps) {
    if (reminders.length === 0) {
        return <EmptyState message="No upcoming reminders." />;
    }

    const columns = [
        {
            title: 'Service',
            dataIndex: 'service',
            key: 'service',
            render: (text: string, record: ServiceReminder) => (
                <div className={styles.serviceContainer}>
                    <div 
                        className={styles.iconWrapper}
                        style={{
                            backgroundColor: `${record.iconColor}20`,
                            color: record.iconColor,
                        }}
                    >
                        {IconMapper[record.iconName] || <BellOutlined />}
                    </div>
                    <span className={styles.serviceName}>{text}</span>
                </div>
            ),
        },
        {
            title: 'Date',
            dataIndex: 'date',
            key: 'date',
            render: (text: string) => <span className={styles.dateText}>{text}</span>,
        },
        {
            title: 'Notes',
            dataIndex: 'notes',
            key: 'notes',
            render: (text: string) => <Text type="secondary">{text || '—'}</Text>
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
            render: (_: any, record: ServiceReminder) => (
                <Dropdown
                    menu={{
                        items: [
                            { key: 'edit', icon: <EditOutlined />, label: 'Edit' },
                            { key: 'delete', icon: <DeleteOutlined />, label: 'Delete', danger: true, onClick: () => onDelete(record.id) }
                        ],
                    }}
                    trigger={['click']}
                >
                    <Button type="text" icon={<MoreOutlined className={styles.moreIcon} />} />
                </Dropdown>
            ),
        },
    ];

    return (
        <Card variant="outlined" className={styles.card}>
            <div className={styles.header}>
                <Title level={4} className={styles.title}>Upcoming Reminders</Title>
            </div>
            <Table
                dataSource={reminders}
                columns={columns}
                rowKey="id"
                pagination={false}
                className={styles.tableContainer}
            />
            <div className={styles.footer}>
                <Button type="link" className={styles.viewAllButton}>View All History</Button>
            </div>
        </Card>
    );
}

