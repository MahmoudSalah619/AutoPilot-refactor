'use client';

import React from 'react';
import { Card, Table, Typography, Button, Dropdown } from 'antd';
import { MoreOutlined, EditOutlined, DeleteOutlined, FileDoneOutlined, SettingOutlined, ThunderboltOutlined, BellOutlined } from '@ant-design/icons';
import { ServiceReminder } from '@/types';
import EmptyState from '@/components/ui/EmptyState';
import StatusBadge from '@/components/ui/StatusBadge';
import { COLORS } from '@/constants/colors';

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
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                        backgroundColor: `${record.iconColor}20`,
                        color: record.iconColor,
                        width: '32px', height: '32px', borderRadius: '8px',
                        display: 'flex', justifyContent: 'center', alignItems: 'center'
                    }}>
                        {IconMapper[record.iconName] || <BellOutlined />}
                    </div>
                    <span style={{ fontWeight: '600' }}>{text}</span>
                </div>
            ),
        },
        {
            title: 'Date',
            dataIndex: 'date',
            key: 'date',
            render: (text: string) => <span style={{ fontWeight: '500' }}>{text}</span>,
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
                    <Button type="text" icon={<MoreOutlined style={{ fontSize: '18px' }} />} />
                </Dropdown>
            ),
        },
    ];

    return (
        <Card variant="outlined" style={{ borderRadius: '16px', overflow: 'hidden' }} bodyStyle={{ padding: 0 }}>
            <div style={{ padding: '24px', borderBottom: `1px solid ${COLORS.border.default}` }}>
                <Title level={4} style={{ margin: 0, fontWeight: 'bold' }}>Upcoming Reminders</Title>
            </div>
            <Table
                dataSource={reminders}
                columns={columns}
                rowKey="id"
                pagination={false}
                style={{ borderTop: 'none' }}
            />
            <div style={{ padding: '16px 24px', borderTop: `1px solid ${COLORS.border.default}`, textAlign: 'center' }}>
                <Button type="link" style={{ color: COLORS.text.secondary }}>View All History</Button>
            </div>
        </Card>
    );
}
