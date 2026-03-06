import React from 'react';
import { Card } from 'antd';
import { BulbOutlined } from '@ant-design/icons';
import { COLORS } from '@/constants/colors';

export default function ProTipCard() {
    return (
        <Card
            variant="borderless"
            style={{
                borderRadius: '16px',
                background: `linear-gradient(135deg, ${COLORS.primary}, #f97316)`,
                color: 'white'
            }}
        >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', padding: '8px', borderRadius: '8px', display: 'flex' }}>
                    <BulbOutlined style={{ fontSize: '20px', color: 'white' }} />
                </div>
                <div>
                    <h5 style={{ color: 'white', margin: 0, marginBottom: '4px', fontSize: '16px', fontWeight: 600 }}>Pro Tip</h5>
                    <span style={{ color: 'rgba(255, 255, 255, 0.9)', display: 'block', lineHeight: 1.5 }}>
                        Consistent tire pressure can improve your fuel efficiency by up to 3%. Don't forget to check it monthly!
                    </span>
                </div>
            </div>
        </Card>
    );
}
