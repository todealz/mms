import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
    HomeIcon,
    ClipboardDocumentListIcon,
    CalendarDaysIcon,
    CubeIcon,
    UsersIcon,
    ChartBarIcon,
    Bars3Icon,
    XMarkIcon,
    ChevronLeftIcon,
    ChevronRightIcon,
} from '@heroicons/react/24/outline';

interface NavItem {
    name: string;
    path: string;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

const navigation: NavItem[] = [
    { name: 'Dashboard', path: '/dashboard', icon: HomeIcon },
    { name: 'Work Orders', path: '/work-orders', icon: ClipboardDocumentListIcon },
    { name: 'Preventive Maintenance', path: '/preventive-maintenance', icon: CalendarDaysIcon },
    { name: 'Assets', path: '/assets', icon: CubeIcon },
    { name: 'Technicians', path: '/technicians', icon: UsersIcon },
    { name: 'Reports', path: '/reports', icon: ChartBarIcon },
];

export default function Sidebar() {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const location = useLocation();

    const toggleCollapse = () => setIsCollapsed(!isCollapsed);
    const toggleMobile = () => setIsMobileOpen(!isMobileOpen);

    const NavItemComponent = ({ item }: { item: NavItem }) => {
        const isActive = location.pathname === item.path ||
            location.pathname.startsWith(`${item.path}/`);
        const Icon = item.icon;

        return (
            <NavLink
                to={item.path}
                onClick={() => setIsMobileOpen(false)}
                className={`
          flex items-center gap-[15px] px-3 py-2.5 rounded-md
          transition-all duration-200
          ${isActive
                        ? 'text-blue-600 bg-blue-50'
                        : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                    }
        `}
            >
                <Icon
                    className={`
            w-[26px] h-[26px] flex-shrink-0
            transition-all duration-200
            ${isActive ? 'text-blue-600' : 'text-gray-500'}
          `}
                />
                {!isCollapsed && (
                    <span className="font-medium text-sm whitespace-nowrap overflow-hidden">
                        {item.name}
                    </span>
                )}
            </NavLink>
        );
    };

    return (
        <>
            {/* Mobile menu button */}
            <button
                onClick={toggleMobile}
                className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg
                   hover:bg-gray-50 transition-all duration-200"
                aria-label="Toggle menu"
            >
                {isMobileOpen ? (
                    <XMarkIcon className="w-6 h-6 text-gray-600" />
                ) : (
                    <Bars3Icon className="w-6 h-6 text-gray-600" />
                )}
            </button>

            {/* Mobile overlay */}
            {isMobileOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black/30 z-30 transition-opacity duration-200"
                    onClick={() => setIsMobileOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
          fixed top-0 left-0 h-full bg-white border-r border-gray-200
          z-40 transition-all duration-300 ease-in-out
          flex flex-col shadow-sm
          
          /* Mobile styles */
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
          
          /* Desktop styles */
          lg:translate-x-0
          ${isCollapsed ? 'lg:w-[72px]' : 'lg:w-[260px]'}
          w-[260px]
        `}
            >
                {/* Logo / Header */}
                <div className="flex items-center justify-between h-16 px-4 border-b border-gray-100">
                    {!isCollapsed && (
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg 
                              flex items-center justify-center shadow-sm">
                                <span className="text-white font-bold text-lg">M</span>
                            </div>
                            <div>
                                <h1 className="font-semibold text-gray-800 text-sm">MMS</h1>
                                <p className="text-[10px] text-gray-400">Maintenance System</p>
                            </div>
                        </div>
                    )}

                    {isCollapsed && (
                        <div className="w-9 h-9 mx-auto bg-gradient-to-br from-blue-500 to-blue-600 
                            rounded-lg flex items-center justify-center shadow-sm">
                            <span className="text-white font-bold text-lg">M</span>
                        </div>
                    )}
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
                    {navigation.map((item) => (
                        <NavItemComponent key={item.path} item={item} />
                    ))}
                </nav>

                {/* Collapse toggle - Desktop only */}
                <div className="hidden lg:block p-3 border-t border-gray-100">
                    <button
                        onClick={toggleCollapse}
                        className="w-full flex items-center justify-center gap-2 px-3 py-2 
                       text-gray-500 hover:text-gray-700 hover:bg-gray-50 
                       rounded-md transition-all duration-200"
                    >
                        {isCollapsed ? (
                            <ChevronRightIcon className="w-5 h-5" />
                        ) : (
                            <>
                                <ChevronLeftIcon className="w-5 h-5" />
                                <span className="text-sm">Collapse</span>
                            </>
                        )}
                    </button>
                </div>

                {/* User info - Auth disabled notice */}
                <div className={`p-3 border-t border-gray-100 ${isCollapsed ? 'hidden' : ''}`}>
                    <div className="flex items-center gap-3 px-2">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                            <span className="text-gray-600 text-sm font-medium">T</span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-700 truncate">TemporaryUser</p>
                            <p className="text-xs text-gray-400 truncate">Admin</p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}
