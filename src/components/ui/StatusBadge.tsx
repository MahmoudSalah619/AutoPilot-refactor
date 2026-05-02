import React from 'react';
import { Tag } from 'antd';
import clsx from 'clsx';
import { StatusBadgeProps } from '@/types';
import styles from './StatusBadge.module.css';

export default function StatusBadge({ status }: StatusBadgeProps) {
    const badgeClass = clsx(styles.badge, {
        [styles.completed]: status === 'Completed',
        [styles.upcoming]: status === 'Upcoming',
        [styles.overdue]: status === 'Overdue',
    });

    return (
        <Tag className={badgeClass}>
            {status}
        </Tag>
    );
}

