import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
    HomeIcon,
    WrenchScrewdriverIcon,
    Cog6ToothIcon,
    CalendarDaysIcon,
    UserGroupIcon,
    UserCircleIcon,
} from '@heroicons/react/24/outline';
import {
    HomeIcon as HomeIconSolid,
    WrenchScrewdriverIcon as WrenchSolid,
    Cog6ToothIcon as CogSolid,
    CalendarDaysIcon as CalendarSolid,
    UserGroupIcon as UserGroupSolid,
} from '@heroicons/react/24/solid';

const navigation = [
    { name: 'Accueil', href: '/dashboard', icon: HomeIcon, iconActive: HomeIconSolid },
    { name: 'Équipements', href: '/assets', icon: Cog6ToothIcon, iconActive: CogSolid },
    { name: 'Correctif', href: '/work-orders', icon: WrenchScrewdriverIcon, iconActive: WrenchSolid },
    { name: 'Préventif', href: '/preventive-maintenance', icon: CalendarDaysIcon, iconActive: CalendarSolid },
    { name: 'Affectation', href: '/technicians', icon: UserGroupIcon, iconActive: UserGroupSolid },
];

export default function MobileLayout() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
                <div>
                    <h1 className="text-lg font-bold text-gray-900">Tableau De Bord</h1>
                    <p className="text-sm text-blue-600">Équipe Électrique</p>
                </div>
                <button className="p-2 rounded-full hover:bg-gray-100">
                    <UserCircleIcon className="w-7 h-7 text-gray-600" />
                </button>
            </header>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto pb-20">
                <Outlet />
            </main>

            {/* Bottom Navigation */}
            <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-2 z-20">
                <div className="flex justify-around items-center max-w-lg mx-auto">
                    {navigation.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.href}
                            className={({ isActive }) =>
                                `flex flex-col items-center px-3 py-1 rounded-lg transition-all duration-200 ${isActive
                                    ? 'text-blue-600'
                                    : 'text-gray-500 hover:text-blue-600'
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <div className={`p-1.5 rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-50' : ''
                                        }`}>
                                        {isActive ? (
                                            <item.iconActive className="w-6 h-6" />
                                        ) : (
                                            <item.icon className="w-6 h-6" />
                                        )}
                                    </div>
                                    <span className={`text-xs mt-0.5 ${isActive ? 'font-medium' : ''}`}>
                                        {item.name}
                                    </span>
                                </>
                            )}
                        </NavLink>
                    ))}
                </div>
            </nav>
        </div>
    );
}
