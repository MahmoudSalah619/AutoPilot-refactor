import React from 'react';
import { Empty, Card } from 'antd';
import { EmptyStateProps } from '@/types';
import { COLORS } from '@/constants/colors';

export default function EmptyState({ message, icon }: EmptyStateProps) {
    return (
        <Card
            variant="outlined"
            style={{
                borderRadius: '16px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '40px 24px',
                backgroundColor: COLORS.background.surface
            }}
        >
            <Empty
                image={icon || Empty.PRESENTED_IMAGE_SIMPLE}
                description={
                    <span style={{ color: COLORS.text.secondary }}>
                        {message}
                    </span>
                }
            />
        </Card>
    );
}
