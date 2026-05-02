'use client';

import React from 'react';
import { Card, Table, Typography, Button } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import { GasEntry } from '@/types';
import EmptyState from '@/components/ui/EmptyState';
import styles from './ConsumptionHistoryTable.module.css';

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
            render: (text: string) => <span className={styles.dateText}>{text}</span>,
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
            render: (val: number) => <span className={styles.efficiencyText}>{val.toFixed(1)} km/L</span>,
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
                    className={styles.deleteButton}
                />
            ),
        },
    ];

    return (
        <Card variant="outlined" className={styles.card}>
            <div className={styles.header}>
                <Title level={4} className={styles.title}>Consumption History</Title>
            </div>
            <Table
                dataSource={entries}
                columns={columns}
                rowKey="id"
                pagination={false}
                className={styles.table}
            />
        </Card>
    );
}

