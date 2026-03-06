import React from 'react';
import StatsOverview from '@/components/maintenance-log/StatsOverview';
import MaintenanceTable from '@/components/maintenance-log/MaintenanceTable';
import UpcomingReminderBanner from '@/components/maintenance-log/UpcomingReminderBanner';
import { mockMaintenanceRecords, maintenanceStats } from '@/data/mockMaintenanceLog';
import { COLORS } from '@/constants/colors';

export default function MaintenanceLogPage() {
    return (
        <div style={{ paddingBottom: '40px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div>
                <h2 style={{ margin: 0, fontWeight: 'bold', fontSize: '30px' }}>Maintenance Log</h2>
                <span style={{ color: COLORS.text.secondary, fontSize: '16px', display: 'block', marginTop: '4px' }}>Manage your vehicle service history</span>
            </div>

            <StatsOverview stats={maintenanceStats} />
            <MaintenanceTable initialRecords={mockMaintenanceRecords} />
            <UpcomingReminderBanner />
        </div>
    );
}
