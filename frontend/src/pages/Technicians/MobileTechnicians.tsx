import { useEffect, useState } from 'react';
import {
    MagnifyingGlassIcon,
    PlusIcon,
    UserIcon,
    PhoneIcon,
    EnvelopeIcon,
} from '@heroicons/react/24/outline';
import { technicianService } from '../../services';

interface Technician {
    id: string;
    name: string;
    email: string;
    phone?: string;
    specialties: string[];
    availability: boolean;
}

export default function MobileTechnicians() {
    const [technicians, setTechnicians] = useState<Technician[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        const fetchTechnicians = async () => {
            try {
                const data = await technicianService.getAll({ search });
                setTechnicians(Array.isArray(data) ? data : (data as any).data || []);
            } catch (error) {
                console.error('Error fetching technicians:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchTechnicians();
    }, [search]);

    return (
        <div className="p-4 space-y-4">
            {/* Header */}
            <h1 className="text-xl font-bold text-gray-900">Affectation des techniciens</h1>

            {/* Search Bar */}
            <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                    type="text"
                    placeholder="Rechercher un technicien..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
            </div>

            {/* Add Button */}
            <button className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors">
                <PlusIcon className="w-5 h-5" />
                <span>Ajouter un technicien</span>
            </button>

            {/* Technicians List */}
            {loading ? (
                <div className="flex items-center justify-center h-32">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
            ) : technicians.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                    <UserIcon className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>Aucun technicien trouvé</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {technicians.map((tech) => (
                        <div
                            key={tech.id}
                            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
                        >
                            <div className="flex items-start gap-3">
                                <div className={`p-3 rounded-xl ${tech.availability ? 'bg-green-100' : 'bg-gray-100'}`}>
                                    <UserIcon className={`w-6 h-6 ${tech.availability ? 'text-green-600' : 'text-gray-500'}`} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2">
                                        <h3 className="font-semibold text-gray-900">
                                            {tech.name}
                                        </h3>
                                        <span className={`text-xs px-2 py-1 rounded-full ${tech.availability
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-red-100 text-red-700'
                                            }`}>
                                            {tech.availability ? 'Disponible' : 'Indisponible'}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                                        <EnvelopeIcon className="w-4 h-4" />
                                        <span className="truncate">{tech.email}</span>
                                    </div>
                                    {tech.phone && (
                                        <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                                            <PhoneIcon className="w-4 h-4" />
                                            <span>{tech.phone}</span>
                                        </div>
                                    )}
                                    {tech.specialties && tech.specialties.length > 0 && (
                                        <div className="flex flex-wrap gap-1 mt-2">
                                            {tech.specialties.slice(0, 3).map((spec, i) => (
                                                <span
                                                    key={i}
                                                    className="text-xs px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full"
                                                >
                                                    {spec}
                                                </span>
                                            ))}
                                            {tech.specialties.length > 3 && (
                                                <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full">
                                                    +{tech.specialties.length - 3}
                                                </span>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
