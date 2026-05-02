import React from 'react';
import { Empty, Card } from 'antd';
import { EmptyStateProps } from '@/types';
import styles from './EmptyState.module.css';

export default function EmptyState({ message, icon }: EmptyStateProps) {
    return (
        <Card
            variant="outlined"
            className={styles.container}
        >
            <Empty
                image={icon || Empty.PRESENTED_IMAGE_SIMPLE}
                description={
                    <span className={styles.description}>
                        {message}
                    </span>
                }
            />
        </Card>
    );
}

