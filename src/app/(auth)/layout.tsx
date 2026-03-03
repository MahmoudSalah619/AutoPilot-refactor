import React from 'react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    // A clean, minimal layout specific for authentication screens without site navigation
    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8f6f6' }}>
            {children}
        </div>
    );
}
