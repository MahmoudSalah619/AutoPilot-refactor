import React from 'react';
import RemindersSection from '@/components/service-reminders/RemindersSection';
import { mockServiceReminders } from '@/data/mockServiceReminders';
import { COLORS } from '@/constants/colors';

export default function ServiceRemindersPage() {
    return (
        <div style={{ paddingBottom: '40px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div>
                <h2 style={{ margin: 0, fontWeight: 'bold', fontSize: '30px' }}>Service Reminders</h2>
                <span style={{ color: COLORS.text.secondary, fontSize: '16px', display: 'block', marginTop: '4px' }}>Never miss a scheduled service</span>
            </div>

            <RemindersSection initialReminders={mockServiceReminders} />
        </div>
    );
}
