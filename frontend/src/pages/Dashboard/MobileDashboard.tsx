import { useEffect, useState } from 'react';
import {
    WrenchScrewdriverIcon,
    CalendarDaysIcon,
    ClockIcon,
    ExclamationTriangleIcon,
    ArrowTrendingUpIcon,
} from '@heroicons/react/24/outline';
import { dashboardService } from '../../services';

interface DashboardStats {
    totalWorkOrders: number;
    pendingWorkOrders: number;
    totalAssets: number;
    totalTechnicians: number;
    activeSchedules: number;
}

interface RecentActivity {
    id: string;
    title: string;
    priority: string;
    status: string;
    createdAt: string;
    asset?: { name: string };
}

export default function MobileDashboard() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsData, recentData] = await Promise.all([
                    dashboardService.getStats(),
                    dashboardService.getRecentWorkOrders(5),
                ]);
                setStats(statsData);
                setRecentActivities(recentData);
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    // Calculate MTTR (Mean Time To Repair) - mock for now
    const mttr = 54.8;

    return (
        <div className="p-4 space-y-4">
            {/* Stat Cards Row */}
            <div className="grid grid-cols-2 gap-3">
                {/* Correctives Ouvertes */}
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                    <div className="flex items-start gap-3">
                        <div className="p-2 bg-orange-50 rounded-xl">
                            <WrenchScrewdriverIcon className="w-5 h-5 text-orange-500" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Correctives ouvertes</p>
                            <p className="text-2xl font-bold text-gray-900">
                                {stats?.pendingWorkOrders || 0}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Préventives en Retard */}
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                    <div className="flex items-start gap-3">
                        <div className="p-2 bg-red-50 rounded-xl">
                            <CalendarDaysIcon className="w-5 h-5 text-red-500" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Préventives en retard</p>
                            <p className="text-2xl font-bold text-gray-900">
                                {stats?.activeSchedules ? Math.min(stats.activeSchedules, 1) : 0}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* TTRM Card */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 rounded-xl">
                        <ClockIcon className="w-5 h-5 text-blue-500" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">TTRM (Temps Moyen de Réparation)</p>
                        <p className="text-2xl font-bold text-gray-900">{mttr}h</p>
                    </div>
                </div>
            </div>

            {/* Activité Récente */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-center gap-2 mb-4">
                    <ArrowTrendingUpIcon className="w-5 h-5 text-gray-400" />
                    <h2 className="text-base font-semibold text-gray-900">Activité récente</h2>
                </div>

                <div className="space-y-3">
                    {recentActivities.length === 0 ? (
                        <p className="text-sm text-gray-500 text-center py-4">
                            Aucune activité récente
                        </p>
                    ) : (
                        recentActivities.map((activity) => (
                            <div
                                key={activity.id}
                                className="flex items-start gap-3 py-2 border-b border-gray-50 last:border-0"
                            >
                                <div className={`w-2 h-2 rounded-full mt-2 ${activity.priority === 'HIGH' ? 'bg-red-500' :
                                        activity.priority === 'MEDIUM' ? 'bg-orange-500' :
                                            'bg-green-500'
                                    }`} />
                                <div className="flex-1">
                                    <p className="text-sm text-gray-800 font-medium">
                                        {activity.title}
                                    </p>
                                    {activity.asset && (
                                        <p className="text-xs text-gray-500 mt-0.5">
                                            {activity.asset.name}
                                        </p>
                                    )}
                                </div>
                                <span className={`text-xs px-2 py-1 rounded-full ${activity.status === 'NEW' ? 'bg-blue-50 text-blue-600' :
                                        activity.status === 'IN_PROGRESS' ? 'bg-yellow-50 text-yellow-600' :
                                            activity.status === 'COMPLETED' ? 'bg-green-50 text-green-600' :
                                                'bg-gray-50 text-gray-600'
                                    }`}>
                                    {activity.status === 'NEW' ? 'Nouveau' :
                                        activity.status === 'IN_PROGRESS' ? 'En cours' :
                                            activity.status === 'COMPLETED' ? 'Terminé' :
                                                'Vérifié'}
                                </span>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Quick Stats Summary */}
            <div className="grid grid-cols-3 gap-3">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-3 text-white text-center">
                    <p className="text-2xl font-bold">{stats?.totalAssets || 0}</p>
                    <p className="text-xs opacity-80">Équipements</p>
                </div>
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-3 text-white text-center">
                    <p className="text-2xl font-bold">{stats?.totalTechnicians || 0}</p>
                    <p className="text-xs opacity-80">Techniciens</p>
                </div>
                <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-3 text-white text-center">
                    <p className="text-2xl font-bold">{stats?.totalWorkOrders || 0}</p>
                    <p className="text-xs opacity-80">Total OT</p>
                </div>
            </div>
        </div>
    );
}
