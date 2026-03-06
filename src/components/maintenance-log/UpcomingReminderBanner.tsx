import React from 'react';
import { Button } from 'antd';
import { WarningOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { COLORS } from '@/constants/colors';

export default function UpcomingReminderBanner() {
    return (
        <div
            style={{
                backgroundColor: 'rgba(236, 91, 19, 0.05)',
                border: `1px solid rgba(236, 91, 19, 0.2)`,
                borderRadius: '16px',
                padding: '24px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '16px'
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ backgroundColor: COLORS.primary, borderRadius: '50%', width: '40px', height: '40px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <WarningOutlined style={{ color: 'white', fontSize: '20px' }} />
                </div>
                <div>
                    <span style={{ display: 'block', fontSize: '16px', marginBottom: '4px', fontWeight: 600 }}>Brake Pads Replacement</span>
                    <span style={{ color: COLORS.primary }}><ClockCircleOutlined style={{ marginRight: '4px' }} /> Due in 1,200 km</span>
                </div>
            </div>
            <Button type="primary" style={{ backgroundColor: COLORS.primary, borderRadius: '8px' }}>
                Schedule Now
            </Button>
        </div>
    );
}
