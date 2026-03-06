import React from 'react';
import { COLORS } from '@/constants/colors';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    // A clean, minimal layout specific for authentication screens without site navigation
    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.background.main }}>
            {children}
        </div>
    );
}
