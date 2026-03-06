'use client';

import React, { useState } from 'react';
import { GasEntry } from '@/types';
import AddEntryForm from './AddEntryForm';
import ConsumptionHistoryTable from './ConsumptionHistoryTable';

interface HistorySectionProps {
    initialEntries: GasEntry[];
}

export default function HistorySection({ initialEntries }: HistorySectionProps) {
    const [entries, setEntries] = useState<GasEntry[]>(initialEntries);

    const handleAdd = (entry: Omit<GasEntry, 'id'>) => {
        // Generates a mock id
        const newEntry = { ...entry, id: 'g' + Math.floor(Math.random() * 100000).toString() };
        setEntries(prev => [newEntry, ...prev]);
    };

    const handleDelete = (id: string) => {
        setEntries(prev => prev.filter(e => e.id !== id));
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <AddEntryForm onAdd={handleAdd} />
            <ConsumptionHistoryTable entries={entries} onDelete={handleDelete} />
        </div>
    );
}
