import React from 'react';
import { Tag } from 'antd';
import { StatusBadgeProps } from '@/types';
import { COLORS } from '@/constants/colors';

export default function StatusBadge({ status }: StatusBadgeProps) {
    // Determine colors based on status matching data-model.md
    let color = 'default';
    let textColor = '#fff';
    if (status === 'Completed') {
        color = 'rgba(16, 185, 129, 0.1)';
        textColor = '#10b981'; // success green
    } else if (status === 'Upcoming') {
        color = 'rgba(245, 158, 11, 0.1)';
        textColor = '#f59e0b'; // amber
    } else if (status === 'Overdue') {
        color = 'rgba(239, 68, 68, 0.1)';
        textColor = '#ef4444'; // error red
    }

    return (
        <Tag
            color={color}
            style={{
                color: textColor,
                borderRadius: '12px',
                fontWeight: '600',
                padding: '2px 10px',
                border: 'none',
                fontSize: '12px'
            }}
        >
            {status}
        </Tag>
    );
}
