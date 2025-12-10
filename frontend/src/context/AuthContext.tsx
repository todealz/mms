import { createContext, useContext, ReactNode } from 'react';
import type { Role } from '../types';

interface AuthUser {
    id: string;
    name: string;
    email: string;
    role: Role;
}

interface AuthContextType {
    user: AuthUser;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
}

/**
 * AUTH CONTEXT - CURRENTLY DISABLED
 * 
 * Authentication is bypassed with a default admin user.
 * All users are considered authenticated.
 * 
 * To re-enable:
 * 1. Implement proper login logic
 * 2. Store JWT token in localStorage
 * 3. Add token refresh logic
 * 4. Enable ProtectedRoute component
 */

// Default admin user when auth is disabled
const DEFAULT_USER: AuthUser = {
    id: 'temp-admin-id',
    name: 'TemporaryUser',
    email: 'admin@temp.local',
    role: 'ADMIN',
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    // ============================================
    // AUTH DISABLED - Always use default user
    // ============================================
    const user = DEFAULT_USER;
    const isAuthenticated = true; // Always authenticated

    const login = async (_email: string, _password: string) => {
        // Auth disabled - login always succeeds
        console.log('Auth is disabled. Login bypassed.');
        // Uncomment when auth is enabled:
        // const response = await api.post('/auth/login', { email, password });
        // localStorage.setItem('token', response.data.token);
        // setUser(response.data.user);
    };

    const logout = () => {
        // Auth disabled - logout is a no-op
        console.log('Auth is disabled. Logout bypassed.');
        // Uncomment when auth is enabled:
        // localStorage.removeItem('token');
        // setUser(null);
        // window.location.href = '/login';
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

export default AuthContext;
