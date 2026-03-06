'use client';

import React, { useState } from 'react';
import { Button } from 'antd';
import { COLORS } from '@/constants/colors';

export default function PeriodToggle() {
    const [period, setPeriod] = useState<'Monthly' | 'Yearly'>('Monthly');

    return (
        <div style={{ backgroundColor: COLORS.background.muted, padding: '4px', borderRadius: '8px', display: 'inline-flex' }}>
            <Button
                type={period === 'Monthly' ? 'primary' : 'text'}
                style={{
                    backgroundColor: period === 'Monthly' ? COLORS.primary : 'transparent',
                    color: period === 'Monthly' ? 'white' : COLORS.text.secondary,
                    border: 'none',
                    boxShadow: period === 'Monthly' ? '0 1px 2px rgba(0,0,0,0.1)' : 'none',
                    fontWeight: '500'
                }}
                onClick={() => setPeriod('Monthly')}
            >
                Monthly
            </Button>
            <Button
                type={period === 'Yearly' ? 'primary' : 'text'}
                style={{
                    backgroundColor: period === 'Yearly' ? COLORS.primary : 'transparent',
                    color: period === 'Yearly' ? 'white' : COLORS.text.secondary,
                    border: 'none',
                    boxShadow: period === 'Yearly' ? '0 1px 2px rgba(0,0,0,0.1)' : 'none',
                    fontWeight: '500'
                }}
                onClick={() => setPeriod('Yearly')}
            >
                Yearly
            </Button>
        </div>
    );
}
