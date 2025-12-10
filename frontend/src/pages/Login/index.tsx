import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * LOGIN PAGE - CURRENTLY BYPASSED
 * 
 * This page is kept for future authentication implementation.
 * Currently it auto-redirects to /dashboard.
 * 
 * To re-enable:
 * 1. Remove the useEffect auto-redirect
 * 2. Implement proper login form submission
 * 3. Connect to AuthContext
 */
export default function LoginPage() {
    const navigate = useNavigate();

    // ============================================
    // AUTH DISABLED - Auto-redirect to dashboard
    // ============================================
    useEffect(() => {
        // Bypass login - redirect to dashboard immediately
        navigate('/dashboard', { replace: true });
    }, [navigate]);

    // This UI won't be visible due to immediate redirect
    // Kept for future use when auth is enabled
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-500 to-blue-700 
                    flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 
                          rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <span className="text-white font-bold text-2xl">M</span>
                    </div>
                    <h1 className="text-2xl font-bold text-gray-800">MMS</h1>
                    <p className="text-gray-500">Maintenance Management System</p>
                </div>

                {/* Auth Disabled Notice */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                    <p className="text-sm text-yellow-800">
                        <strong>Notice:</strong> Authentication is currently disabled.
                        You will be redirected to the dashboard automatically.
                    </p>
                </div>

                {/* Login Form (disabled) */}
                <form className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                            Email
                        </label>
                        <input
                            type="email"
                            disabled
                            placeholder="admin@example.com"
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg 
                         bg-gray-50 text-gray-400 cursor-not-allowed"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                            Password
                        </label>
                        <input
                            type="password"
                            disabled
                            placeholder="••••••••"
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg 
                         bg-gray-50 text-gray-400 cursor-not-allowed"
                        />
                    </div>
                    <button
                        type="button"
                        disabled
                        className="w-full py-2.5 bg-gray-300 text-gray-500 rounded-lg 
                       font-medium cursor-not-allowed"
                    >
                        Login (Disabled)
                    </button>
                </form>

                <p className="text-center text-sm text-gray-400 mt-6">
                    Redirecting to dashboard...
                </p>
            </div>
        </div>
    );
}
