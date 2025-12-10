import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    PlusIcon,
    MagnifyingGlassIcon,
    EyeIcon,
    PencilIcon,
    TrashIcon,
    PhotoIcon,
} from '@heroicons/react/24/outline';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Badge, { getAssetStatusVariant } from '../../components/ui/Badge';
import Modal, { ModalFooter } from '../../components/ui/Modal';
import { assetService } from '../../services';
import type { Asset, AssetStatus } from '../../types';
import { format } from 'date-fns';

export default function AssetsList() {
    const [assets, setAssets] = useState<Asset[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [deleteId, setDeleteId] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        name: '',
        location: '',
        serialNumber: '',
        purchaseDate: '',
        supplier: '',
        status: 'OPERATIONAL' as AssetStatus,
    });
    const [formLoading, setFormLoading] = useState(false);

    useEffect(() => {
        loadAssets();
    }, []);

    const loadAssets = async () => {
        try {
            setLoading(true);
            const data = await assetService.getAll({ search, status: statusFilter || undefined });
            setAssets(data);
        } catch (error) {
            console.error('Failed to load assets:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = () => {
        loadAssets();
    };

    const handleCreate = async () => {
        try {
            setFormLoading(true);
            await assetService.create(formData);
            setShowCreateModal(false);
            setFormData({
                name: '',
                location: '',
                serialNumber: '',
                purchaseDate: '',
                supplier: '',
                status: 'OPERATIONAL',
            });
            loadAssets();
        } catch (error) {
            console.error('Failed to create asset:', error);
        } finally {
            setFormLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!deleteId) return;
        try {
            await assetService.delete(deleteId);
            setDeleteId(null);
            loadAssets();
        } catch (error) {
            console.error('Failed to delete asset:', error);
        }
    };

    const statusOptions = [
        { value: '', label: 'All Statuses' },
        { value: 'OPERATIONAL', label: 'Operational' },
        { value: 'UNDER_MAINTENANCE', label: 'Under Maintenance' },
        { value: 'OUT_OF_SERVICE', label: 'Out of Service' },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Assets</h1>
                    <p className="text-gray-500 mt-1">Manage equipment and machinery</p>
                </div>
                <Button onClick={() => setShowCreateModal(true)}>
                    <PlusIcon className="w-5 h-5 mr-2" />
                    Add Asset
                </Button>
            </div>

            {/* Search and Filters */}
            <Card>
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 flex gap-2">
                        <div className="flex-1 relative">
                            <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search assets..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg 
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <Button onClick={handleSearch}>Search</Button>
                    </div>
                    <div className="w-48">
                        <Select
                            value={statusFilter}
                            onChange={(e) => {
                                setStatusFilter(e.target.value);
                                setTimeout(loadAssets, 0);
                            }}
                            options={statusOptions}
                        />
                    </div>
                </div>
            </Card>

            {/* Assets Grid */}
            {loading ? (
                <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            ) : assets.length === 0 ? (
                <Card>
                    <div className="py-12 text-center text-gray-500">
                        <PhotoIcon className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                        <p>No assets found</p>
                    </div>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {assets.map((asset) => (
                        <Card key={asset.id} className="hover:shadow-md transition-all duration-200">
                            {/* Image */}
                            <div className="h-40 bg-gray-100 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                                {asset.imageUrl ? (
                                    <img
                                        src={asset.imageUrl}
                                        alt={asset.name}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <PhotoIcon className="w-16 h-16 text-gray-300" />
                                )}
                            </div>

                            {/* Content */}
                            <div className="space-y-3">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h3 className="font-semibold text-gray-800">{asset.name}</h3>
                                        <p className="text-sm text-gray-500">{asset.location}</p>
                                    </div>
                                    <Badge variant={getAssetStatusVariant(asset.status)}>
                                        {asset.status.replace('_', ' ')}
                                    </Badge>
                                </div>

                                <div className="text-sm text-gray-600 space-y-1">
                                    <p>
                                        <span className="text-gray-400">Serial:</span> {asset.serialNumber}
                                    </p>
                                    {asset.supplier && (
                                        <p>
                                            <span className="text-gray-400">Supplier:</span> {asset.supplier}
                                        </p>
                                    )}
                                    {asset.purchaseDate && (
                                        <p>
                                            <span className="text-gray-400">Purchased:</span>{' '}
                                            {format(new Date(asset.purchaseDate), 'MMM d, yyyy')}
                                        </p>
                                    )}
                                </div>

                                {/* Stats */}
                                <div className="flex gap-4 pt-2 border-t border-gray-100">
                                    <div className="text-center">
                                        <p className="text-lg font-semibold text-gray-800">
                                            {asset._count?.workOrders || 0}
                                        </p>
                                        <p className="text-xs text-gray-500">Work Orders</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-lg font-semibold text-gray-800">
                                            {asset._count?.pmSchedules || 0}
                                        </p>
                                        <p className="text-xs text-gray-500">PM Schedules</p>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2 pt-2">
                                    <Link to={`/assets/${asset.id}`} className="flex-1">
                                        <Button variant="secondary" className="w-full" size="sm">
                                            <EyeIcon className="w-4 h-4 mr-1" />
                                            View
                                        </Button>
                                    </Link>
                                    <Link to={`/assets/${asset.id}/edit`}>
                                        <Button variant="ghost" size="sm">
                                            <PencilIcon className="w-4 h-4" />
                                        </Button>
                                    </Link>
                                    <Button variant="ghost" size="sm" onClick={() => setDeleteId(asset.id)}>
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
                title="Add New Asset"
                size="lg"
            >
                <div className="space-y-4">
                    <Input
                        label="Asset Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter asset name"
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Location"
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            placeholder="Building, room, area"
                        />
                        <Input
                            label="Serial Number"
                            value={formData.serialNumber}
                            onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })}
                            placeholder="Unique identifier"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Purchase Date"
                            type="date"
                            value={formData.purchaseDate}
                            onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
                        />
                        <Input
                            label="Supplier"
                            value={formData.supplier}
                            onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                            placeholder="Supplier name"
                        />
                    </div>
                    <Select
                        label="Status"
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value as AssetStatus })}
                        options={[
                            { value: 'OPERATIONAL', label: 'Operational' },
                            { value: 'UNDER_MAINTENANCE', label: 'Under Maintenance' },
                            { value: 'OUT_OF_SERVICE', label: 'Out of Service' },
                        ]}
                    />
                </div>
                <ModalFooter>
                    <Button variant="secondary" onClick={() => setShowCreateModal(false)}>
                        Cancel
                    </Button>
                    <Button
                        onClick={handleCreate}
                        isLoading={formLoading}
                        disabled={!formData.name || !formData.location || !formData.serialNumber}
                    >
                        Create Asset
                    </Button>
                </ModalFooter>
            </Modal>

            {/* Delete Modal */}
            <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Asset" size="sm">
                <p className="text-gray-600">
                    Are you sure you want to delete this asset? This will also delete all associated
                    attachments.
                </p>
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
