'use client';

import React, { useState } from 'react';
import { ServiceReminder } from '@/types';
import AddReminderForm from './AddReminderForm';
import RemindersTable from './RemindersTable';

interface RemindersSectionProps {
    initialReminders: ServiceReminder[];
}

export default function RemindersSection({ initialReminders }: RemindersSectionProps) {
    const [reminders, setReminders] = useState<ServiceReminder[]>(initialReminders);

    const handleAdd = (entry: Omit<ServiceReminder, 'id'>) => {
        const newEntry = { ...entry, id: 'r' + Math.floor(Math.random() * 100000).toString() };
        setReminders(prev => [newEntry, ...prev]);
    };

    const handleDelete = (id: string) => {
        setReminders(prev => prev.filter(r => r.id !== id));
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <AddReminderForm onAdd={handleAdd} />
            <RemindersTable reminders={reminders} onDelete={handleDelete} />
        </div>
    );
}
