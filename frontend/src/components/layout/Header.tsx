import { BellIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../../context/AuthContext';

interface HeaderProps {
    title?: string;
}

export default function Header({ title }: HeaderProps) {
    const { user } = useAuth();

    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
            {/* Left side - Title */}
            <div>
                {title && <h1 className="text-xl font-semibold text-gray-800">{title}</h1>}
            </div>

            {/* Right side - Actions */}
            <div className="flex items-center gap-4">
                {/* Search */}
                <div className="hidden md:flex items-center bg-gray-50 rounded-lg px-3 py-2 gap-2">
                    <MagnifyingGlassIcon className="w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="bg-transparent border-none outline-none text-sm text-gray-600 
                       placeholder-gray-400 w-48"
                    />
                </div>

                {/* Notifications */}
                <button className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-50 
                           rounded-lg transition-all duration-200">
                    <BellIcon className="w-6 h-6" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                {/* User */}
                <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
                    <div className="hidden sm:block text-right">
                        <p className="text-sm font-medium text-gray-700">{user.name}</p>
                        <p className="text-xs text-gray-400">{user.role}</p>
                    </div>
                    <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full 
                          flex items-center justify-center">
                        <span className="text-white font-medium text-sm">
                            {user.name.charAt(0).toUpperCase()}
                        </span>
                    </div>
                </div>
            </div>
        </header>
    );
}
