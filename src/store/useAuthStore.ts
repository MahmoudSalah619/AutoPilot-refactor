import { create } from 'zustand';
import { AuthState, User } from '@/types';

export const useAuthStore = create<AuthState>((set) => ({
    isAuthenticated: false,
    user: null,
    login: async (credentials: any) => {
        // Mock login simulating API delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        // Set a dummy cookie so middleware passes
        document.cookie = "auth_token=mock_dummy_token; path=/";

        set({
            isAuthenticated: true,
            user: {
                id: 'user-123',
                email: credentials?.email || 'test@example.com',
                name: 'Demo User',
                role: 'user',
                avatarUrl: 'https://xsgames.co/randomusers/avatar.php?g=pixel'
            }
        });
    },
    signup: async (credentials: any) => {
        // Mock signup simulating API delay
        await new Promise((resolve) => setTimeout(resolve, 800));

        // Set a dummy cookie so middleware passes
        document.cookie = "auth_token=mock_dummy_token; path=/";

        set({
            isAuthenticated: true,
            user: {
                id: 'user-' + Math.random().toString(36).substr(2, 9),
                email: credentials?.email || 'newuser@example.com',
                name: credentials?.name || 'New User',
                role: 'user',
                avatarUrl: 'https://xsgames.co/randomusers/avatar.php?g=pixel'
            }
        });
    },
    logout: () => {
        // Wipe dummy cookie
        document.cookie = "auth_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        set({
            isAuthenticated: false,
            user: null
        });
    }
}));
