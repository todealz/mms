import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

interface LayoutProps {
    title?: string;
}

export default function Layout({ title }: LayoutProps) {
    return (
        <div className="min-h-screen bg-gray-50">
            <Sidebar />

            {/* Main content area */}
            <div className="lg:ml-[260px] min-h-screen flex flex-col transition-all duration-300">
                <Header title={title} />

                <main className="flex-1 p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
