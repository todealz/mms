import { useEffect, useState } from 'react';
import {
    PlusIcon,
    MagnifyingGlassIcon,
    PhoneIcon,
    EnvelopeIcon,
    TrashIcon,
    PencilIcon,
} from '@heroicons/react/24/outline';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Badge from '../../components/ui/Badge';
import Modal, { ModalFooter } from '../../components/ui/Modal';
import { technicianService } from '../../services';
import type { User } from '../../types';

export default function TechniciansList() {
    const [technicians, setTechnicians] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [deleteId, setDeleteId] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        specialties: [] as string[],
        availability: true,
    });
    const [specialtyInput, setSpecialtyInput] = useState('');
    const [formLoading, setFormLoading] = useState(false);

    useEffect(() => {
        loadTechnicians();
    }, []);

    const loadTechnicians = async () => {
        try {
            setLoading(true);
            const data = await technicianService.getAll({ search: search || undefined });
            setTechnicians(data);
        } catch (error) {
            console.error('Failed to load technicians:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async () => {
        try {
            setFormLoading(true);
            await technicianService.create(formData);
            setShowCreateModal(false);
            setFormData({ name: '', email: '', phone: '', specialties: [], availability: true });
            loadTechnicians();
        } catch (error) {
            console.error('Failed to create technician:', error);
        } finally {
            setFormLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!deleteId) return;
        try {
            await technicianService.delete(deleteId);
            setDeleteId(null);
            loadTechnicians();
        } catch (error) {
            console.error('Failed to delete technician:', error);
        }
    };

    const addSpecialty = () => {
        if (specialtyInput.trim() && !formData.specialties.includes(specialtyInput.trim())) {
            setFormData({
                ...formData,
                specialties: [...formData.specialties, specialtyInput.trim()],
            });
            setSpecialtyInput('');
        }
    };

    const removeSpecialty = (spec: string) => {
        setFormData({
            ...formData,
            specialties: formData.specialties.filter((s) => s !== spec),
        });
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Technicians</h1>
                    <p className="text-gray-500 mt-1">Manage maintenance personnel</p>
                </div>
                <Button onClick={() => setShowCreateModal(true)}>
                    <PlusIcon className="w-5 h-5 mr-2" />
                    Add Technician
                </Button>
            </div>

            {/* Search */}
            <Card>
                <div className="flex gap-2">
                    <div className="flex-1 relative">
                        <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search technicians..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && loadTechnicians()}
                            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg 
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <Button onClick={loadTechnicians}>Search</Button>
                </div>
            </Card>

            {/* Technicians Grid */}
            {loading ? (
                <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            ) : technicians.length === 0 ? (
                <Card>
                    <div className="py-12 text-center text-gray-500">No technicians found</div>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {technicians.map((tech) => (
                        <Card key={tech.id} className="hover:shadow-md transition-all duration-200">
                            <div className="flex items-start gap-4">
                                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 
                                rounded-full flex items-center justify-center flex-shrink-0">
                                    <span className="text-white font-semibold text-xl">
                                        {tech.name.charAt(0).toUpperCase()}
                                    </span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-semibold text-gray-800 truncate">{tech.name}</h3>
                                        <Badge variant={tech.availability ? 'success' : 'gray'}>
                                            {tech.availability ? 'Available' : 'Busy'}
                                        </Badge>
                                    </div>
                                    <p className="text-sm text-gray-500 capitalize">{tech.role.toLowerCase()}</p>
                                </div>
                            </div>

                            <div className="mt-4 space-y-2">
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <EnvelopeIcon className="w-4 h-4 text-gray-400" />
                                    <span className="truncate">{tech.email}</span>
                                </div>
                                {tech.phone && (
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <PhoneIcon className="w-4 h-4 text-gray-400" />
                                        <span>{tech.phone}</span>
                                    </div>
                                )}
                            </div>

                            {tech.specialties.length > 0 && (
                                <div className="mt-4 flex flex-wrap gap-1">
                                    {tech.specialties.map((spec) => (
                                        <span
                                            key={spec}
                                            className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full"
                                        >
                                            {spec}
                                        </span>
                                    ))}
                                </div>
                            )}

                            <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                                <p className="text-sm text-gray-500">
                                    <span className="font-medium text-gray-800">{tech._count?.workOrders || 0}</span>{' '}
                                    assigned work orders
                                </p>
                                <div className="flex gap-1">
                                    <Button variant="ghost" size="sm">
                                        <PencilIcon className="w-4 h-4" />
                                    </Button>
                                    <Button variant="ghost" size="sm" onClick={() => setDeleteId(tech.id)}>
                                        <TrashIcon className="w-4 h-4 text-red-500" />
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            {/* Create Modal */}
            <Modal
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                title="Add New Technician"
                size="lg"
            >
                <div className="space-y-4">
                    <Input
                        label="Full Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="john@example.com"
                        />
                        <Input
                            label="Phone"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+1 234 567 8900"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Specialties</label>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={specialtyInput}
                                onChange={(e) => setSpecialtyInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSpecialty())}
                                placeholder="Add specialty..."
                                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg 
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <Button type="button" onClick={addSpecialty} variant="secondary">
                                Add
                            </Button>
                        </div>
                        {formData.specialties.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-2">
                                {formData.specialties.map((spec) => (
                                    <span
                                        key={spec}
                                        className="inline-flex items-center gap-1 px-2 py-1 bg-blue-50 
                               text-blue-700 text-sm rounded-full"
                                    >
                                        {spec}
                                        <button
                                            type="button"
                                            onClick={() => removeSpecialty(spec)}
                                            className="hover:text-blue-900"
                                        >
                                            ×
                                        </button>
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            id="availability"
                            checked={formData.availability}
                            onChange={(e) => setFormData({ ...formData, availability: e.target.checked })}
                            className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                        />
                        <label htmlFor="availability" className="text-sm text-gray-700">
                            Available for assignment
                        </label>
                    </div>
                </div>
                <ModalFooter>
                    <Button variant="secondary" onClick={() => setShowCreateModal(false)}>
                        Cancel
                    </Button>
                    <Button
                        onClick={handleCreate}
                        isLoading={formLoading}
                        disabled={!formData.name || !formData.email}
                    >
                        Add Technician
                    </Button>
                </ModalFooter>
            </Modal>

            {/* Delete Modal */}
            <Modal
                isOpen={!!deleteId}
                onClose={() => setDeleteId(null)}
                title="Delete Technician"
                size="sm"
            >
                <p className="text-gray-600">Are you sure you want to delete this technician?</p>
                <ModalFooter>
                    <Button variant="secondary" onClick={() => setDeleteId(null)}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={handleDelete}>
                        Delete
                    </Button>
                </ModalFooter>
            </Modal>
        </div>
    );
}
