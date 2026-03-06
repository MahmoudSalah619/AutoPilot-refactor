'use client';

import React from 'react';
import { Card, Table, Typography, Button } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import { GasEntry } from '@/types';
import EmptyState from '@/components/ui/EmptyState';
import { COLORS } from '@/constants/colors';

const { Title } = Typography;

interface ConsumptionHistoryTableProps {
    entries: GasEntry[];
    onDelete: (id: string) => void;
}

export default function ConsumptionHistoryTable({ entries, onDelete }: ConsumptionHistoryTableProps) {
    if (entries.length === 0) {
        return <EmptyState message="No gas entries found. Add your first fill-up above." />;
    }

    const columns = [
        {
            title: 'Date',
            dataIndex: 'date',
            key: 'date',
            render: (text: string) => <span style={{ fontWeight: '500' }}>{text}</span>,
        },
        {
            title: 'Kilometers',
            dataIndex: 'kilometers',
            key: 'kilometers',
            render: (val: number) => `${val} km`,
        },
        {
            title: 'Liters',
            dataIndex: 'liters',
            key: 'liters',
            render: (val: number) => `${val} L`,
        },
        {
            title: 'Efficiency',
            dataIndex: 'efficiency',
            key: 'efficiency',
            render: (val: number) => <span style={{ color: COLORS.success, fontWeight: '500' }}>{val.toFixed(1)} km/L</span>,
        },
        {
            title: '',
            key: 'actions',
            align: 'right' as const,
            render: (_: any, record: GasEntry) => (
                <Button
                    type="text"
                    danger
                    icon={<DeleteOutlined />}
                    onClick={() => onDelete(record.id)}
                    style={{ opacity: 0.7 }}
                />
            ),
        },
    ];

    return (
        <Card variant="outlined" style={{ borderRadius: '16px', overflow: 'hidden' }} bodyStyle={{ padding: 0 }}>
            <div style={{ padding: '24px', borderBottom: `1px solid ${COLORS.border.default}` }}>
                <Title level={4} style={{ margin: 0, fontWeight: 'bold' }}>Consumption History</Title>
            </div>
            <Table
                dataSource={entries}
                columns={columns}
                rowKey="id"
                pagination={false}
                style={{ borderTop: 'none', borderRadius: '16px' }}
            />
        </Card>
    );
}
