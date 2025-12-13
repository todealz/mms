import { useEffect, useState } from 'react';
import {
    MagnifyingGlassIcon,
    PlusIcon,
    CalendarDaysIcon,
    ArrowPathIcon,
} from '@heroicons/react/24/outline';
import { pmService } from '../../services';

interface PMSchedule {
    id: string;
    title: string;
    description?: string;
    frequency: string;
    nextDueDate: string;
    isActive: boolean;
    asset?: { name: string };
}

const frequencyLabels: Record<string, string> = {
    DAILY: 'Quotidien',
    WEEKLY: 'Hebdomadaire',
    MONTHLY: 'Mensuel',
    QUARTERLY: 'Trimestriel',
    YEARLY: 'Annuel',
};

export default function MobilePreventive() {
    const [schedules, setSchedules] = useState<PMSchedule[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSchedules = async () => {
            try {
                const data = await pmService.getAll();
                setSchedules(data);
            } catch (error) {
                console.error('Error fetching PM schedules:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchSchedules();
    }, []);

    const isOverdue = (dateStr: string) => {
        return new Date(dateStr) < new Date();
    };

    return (
        <div className="p-4 space-y-4">
            {/* Header */}
            <h1 className="text-xl font-bold text-gray-900">Maintenance préventive</h1>

            {/* Add Button */}
            <button className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors">
                <PlusIcon className="w-5 h-5" />
                <span>Nouveau planning</span>
            </button>

            {/* Schedules List */}
            {loading ? (
                <div className="flex items-center justify-center h-32">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
            ) : schedules.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                    <CalendarDaysIcon className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>Aucun planning préventif</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {schedules.map((pm) => (
                        <div
                            key={pm.id}
                            className={`bg-white rounded-2xl p-4 shadow-sm border ${isOverdue(pm.nextDueDate) ? 'border-red-200 bg-red-50/30' : 'border-gray-100'
                                }`}
                        >
                            <div className="flex items-start gap-3">
                                <div className={`p-2 rounded-xl ${isOverdue(pm.nextDueDate) ? 'bg-red-100' : 'bg-blue-50'
                                    }`}>
                                    <ArrowPathIcon className={`w-5 h-5 ${isOverdue(pm.nextDueDate) ? 'text-red-500' : 'text-blue-500'
                                        }`} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2">
                                        <h3 className="font-semibold text-gray-900">
                                            {pm.title}
                                        </h3>
                                        <span className={`text-xs px-2 py-1 rounded-full ${pm.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                                            }`}>
                                            {pm.isActive ? 'Actif' : 'Inactif'}
                                        </span>
                                    </div>
                                    {pm.asset && (
                                        <p className="text-sm text-gray-500 mt-1">
                                            {pm.asset.name}
                                        </p>
                                    )}
                                    <div className="flex items-center gap-4 mt-2 text-sm">
                                        <span className="text-gray-500">
                                            {frequencyLabels[pm.frequency] || pm.frequency}
                                        </span>
                                        <span className={`${isOverdue(pm.nextDueDate) ? 'text-red-600 font-medium' : 'text-gray-500'}`}>
                                            Échéance: {new Date(pm.nextDueDate).toLocaleDateString('fr-FR', {
                                                day: 'numeric',
                                                month: 'short',
                                            })}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
