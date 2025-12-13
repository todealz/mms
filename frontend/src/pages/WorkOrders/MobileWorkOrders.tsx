import { useEffect, useState } from 'react';
import {
    MagnifyingGlassIcon,
    PlusIcon,
    WrenchScrewdriverIcon,
    FunnelIcon,
} from '@heroicons/react/24/outline';
import { workOrderService } from '../../services';

interface WorkOrder {
    id: string;
    title: string;
    description?: string;
    priority: string;
    status: string;
    createdAt: string;
    asset?: { name: string };
    technician?: { name: string };
}

const statusLabels: Record<string, string> = {
    NEW: 'Nouveau',
    IN_PROGRESS: 'En cours',
    COMPLETED: 'Terminé',
    VERIFIED: 'Vérifié',
};

const statusColors: Record<string, string> = {
    NEW: 'bg-blue-100 text-blue-700',
    IN_PROGRESS: 'bg-yellow-100 text-yellow-700',
    COMPLETED: 'bg-green-100 text-green-700',
    VERIFIED: 'bg-purple-100 text-purple-700',
};

const priorityColors: Record<string, string> = {
    HIGH: 'bg-red-500',
    MEDIUM: 'bg-orange-500',
    LOW: 'bg-green-500',
};

export default function MobileWorkOrders() {
    const [workOrders, setWorkOrders] = useState<WorkOrder[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('');
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        const fetchWorkOrders = async () => {
            try {
                const params: any = { search };
                if (statusFilter) params.status = statusFilter;
                const data = await workOrderService.getAll(params);
                setWorkOrders(Array.isArray(data) ? data : (data as any).data || []);
            } catch (error) {
                console.error('Error fetching work orders:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchWorkOrders();
    }, [search, statusFilter]);

    return (
        <div className="p-4 space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-bold text-gray-900">Interventions correctives</h1>
                <button
                    onClick={() => setShowFilters(!showFilters)}
                    className={`p-2 rounded-lg ${showFilters ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}`}
                >
                    <FunnelIcon className="w-5 h-5" />
                </button>
            </div>

            {/* Search Bar */}
            <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                    type="text"
                    placeholder="Rechercher une intervention..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
            </div>

            {/* Filters */}
            {showFilters && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                    <button
                        onClick={() => setStatusFilter('')}
                        className={`px-3 py-1.5 rounded-full text-sm whitespace-nowrap ${!statusFilter ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}
                    >
                        Tous
                    </button>
                    {Object.entries(statusLabels).map(([key, label]) => (
                        <button
                            key={key}
                            onClick={() => setStatusFilter(key)}
                            className={`px-3 py-1.5 rounded-full text-sm whitespace-nowrap ${statusFilter === key ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            )}

            {/* Add Button */}
            <button className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors">
                <PlusIcon className="w-5 h-5" />
                <span>Nouvelle intervention</span>
            </button>

            {/* Work Orders List */}
            {loading ? (
                <div className="flex items-center justify-center h-32">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
            ) : workOrders.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                    <WrenchScrewdriverIcon className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>Aucune intervention trouvée</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {workOrders.map((wo) => (
                        <div
                            key={wo.id}
                            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
                        >
                            <div className="flex items-start gap-3">
                                <div className={`w-2 h-full min-h-[60px] rounded-full ${priorityColors[wo.priority] || 'bg-gray-300'}`} />
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2">
                                        <h3 className="font-semibold text-gray-900 line-clamp-2">
                                            {wo.title}
                                        </h3>
                                        <span className={`text-xs px-2 py-1 rounded-full whitespace-nowrap ${statusColors[wo.status] || 'bg-gray-100 text-gray-600'}`}>
                                            {statusLabels[wo.status] || wo.status}
                                        </span>
                                    </div>
                                    {wo.asset && (
                                        <p className="text-sm text-gray-500 mt-1">
                                            Équipement: {wo.asset.name}
                                        </p>
                                    )}
                                    {wo.technician && (
                                        <p className="text-sm text-blue-600 mt-1">
                                            Assigné à: {wo.technician.name}
                                        </p>
                                    )}
                                    <p className="text-xs text-gray-400 mt-2">
                                        {new Date(wo.createdAt).toLocaleDateString('fr-FR', {
                                            day: 'numeric',
                                            month: 'short',
                                            year: 'numeric',
                                        })}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
