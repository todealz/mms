import { useEffect, useState } from 'react';
import {
    MagnifyingGlassIcon,
    PlusIcon,
    Cog6ToothIcon,
    MapPinIcon,
} from '@heroicons/react/24/outline';
import { assetService } from '../../services';

interface Asset {
    id: string;
    name: string;
    location: string;
    serialNumber: string;
    status: string;
    imageUrl?: string;
}

const statusLabels: Record<string, string> = {
    OPERATIONAL: 'Opérationnel',
    UNDER_MAINTENANCE: 'En maintenance',
    OUT_OF_SERVICE: 'Hors service',
};

const statusColors: Record<string, string> = {
    OPERATIONAL: 'bg-green-100 text-green-700',
    UNDER_MAINTENANCE: 'bg-yellow-100 text-yellow-700',
    OUT_OF_SERVICE: 'bg-red-100 text-red-700',
};

export default function MobileAssets() {
    const [assets, setAssets] = useState<Asset[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        const fetchAssets = async () => {
            try {
                const data = await assetService.getAll({ search });
                setAssets(Array.isArray(data) ? data : (data as any).data || []);
            } catch (error) {
                console.error('Error fetching assets:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchAssets();
    }, [search]);

    return (
        <div className="p-4 space-y-4">
            {/* Search Bar */}
            <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                    type="text"
                    placeholder="Rechercher un équipement..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
            </div>

            {/* Add Button */}
            <button className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors">
                <PlusIcon className="w-5 h-5" />
                <span>Ajouter un équipement</span>
            </button>

            {/* Assets List */}
            {loading ? (
                <div className="flex items-center justify-center h-32">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
            ) : assets.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                    <Cog6ToothIcon className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>Aucun équipement trouvé</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {assets.map((asset) => (
                        <div
                            key={asset.id}
                            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
                        >
                            <div className="flex items-start gap-3">
                                <div className="p-3 bg-gray-100 rounded-xl">
                                    <Cog6ToothIcon className="w-6 h-6 text-gray-600" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-semibold text-gray-900 truncate">
                                        {asset.name}
                                    </h3>
                                    <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                                        <MapPinIcon className="w-4 h-4" />
                                        <span className="truncate">{asset.location}</span>
                                    </div>
                                    <p className="text-xs text-gray-400 mt-1">
                                        S/N: {asset.serialNumber}
                                    </p>
                                </div>
                                <span className={`text-xs px-2 py-1 rounded-full ${statusColors[asset.status] || 'bg-gray-100 text-gray-600'}`}>
                                    {statusLabels[asset.status] || asset.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
