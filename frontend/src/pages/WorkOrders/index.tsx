import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
    PlusIcon,
    MagnifyingGlassIcon,
    FunnelIcon,
    EyeIcon,
    PencilIcon,
    TrashIcon,
} from '@heroicons/react/24/outline';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Badge, { getStatusBadgeVariant, getPriorityBadgeVariant } from '../../components/ui/Badge';
import Pagination from '../../components/ui/Pagination';
import Modal, { ModalFooter } from '../../components/ui/Modal';
import { workOrderService, assetService, technicianService } from '../../services';
import type { WorkOrder, Asset, User, PaginatedResponse, Priority, WOStatus } from '../../types';
import { format } from 'date-fns';

export default function WorkOrdersList() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [workOrders, setWorkOrders] = useState<WorkOrder[]>([]);
    const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 0 });
    const [loading, setLoading] = useState(true);
    const [showFilters, setShowFilters] = useState(false);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [deleteId, setDeleteId] = useState<string | null>(null);

    // Assets and technicians for dropdowns
    const [assets, setAssets] = useState<Asset[]>([]);
    const [technicians, setTechnicians] = useState<User[]>([]);

    // Filter state
    const [search, setSearch] = useState(searchParams.get('search') || '');
    const [statusFilter, setStatusFilter] = useState(searchParams.get('status') || '');
    const [priorityFilter, setPriorityFilter] = useState(searchParams.get('priority') || '');

    // Form state
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        priority: 'MEDIUM' as Priority,
        dueDate: '',
        assetId: '',
        technicianId: '',
    });
    const [formLoading, setFormLoading] = useState(false);

    useEffect(() => {
        loadWorkOrders();
        loadDropdownData();
    }, [searchParams]);

    const loadWorkOrders = async () => {
        try {
            setLoading(true);
            const params = {
                search: searchParams.get('search') || undefined,
                status: searchParams.get('status') || undefined,
                priority: searchParams.get('priority') || undefined,
                page: Number(searchParams.get('page')) || 1,
                limit: 10,
            };
            const response = await workOrderService.getAll(params);
            setWorkOrders(response.data);
            setPagination(response.pagination);
        } catch (error) {
            console.error('Failed to load work orders:', error);
        } finally {
            setLoading(false);
        }
    };

    const loadDropdownData = async () => {
        try {
            const [assetsData, techsData] = await Promise.all([
                assetService.getAll(),
                technicianService.getAvailable(),
            ]);
            setAssets(assetsData);
            setTechnicians(techsData);
        } catch (error) {
            console.error('Failed to load dropdown data:', error);
        }
    };

    const handleSearch = () => {
        const params = new URLSearchParams();
        if (search) params.set('search', search);
        if (statusFilter) params.set('status', statusFilter);
        if (priorityFilter) params.set('priority', priorityFilter);
        setSearchParams(params);
    };

    const handlePageChange = (page: number) => {
        const params = new URLSearchParams(searchParams);
        params.set('page', String(page));
        setSearchParams(params);
    };

    const handleCreate = async () => {
        try {
            setFormLoading(true);
            await workOrderService.create(formData);
            setShowCreateModal(false);
            setFormData({
                title: '',
                description: '',
                priority: 'MEDIUM',
                dueDate: '',
                assetId: '',
                technicianId: '',
            });
            loadWorkOrders();
        } catch (error) {
            console.error('Failed to create work order:', error);
        } finally {
            setFormLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!deleteId) return;
        try {
            await workOrderService.delete(deleteId);
            setDeleteId(null);
            loadWorkOrders();
        } catch (error) {
            console.error('Failed to delete work order:', error);
        }
    };

    const statusOptions = [
        { value: '', label: 'All Statuses' },
        { value: 'NEW', label: 'New' },
        { value: 'IN_PROGRESS', label: 'In Progress' },
        { value: 'COMPLETED', label: 'Completed' },
        { value: 'VERIFIED', label: 'Verified' },
    ];

    const priorityOptions = [
        { value: '', label: 'All Priorities' },
        { value: 'HIGH', label: 'High' },
        { value: 'MEDIUM', label: 'Medium' },
        { value: 'LOW', label: 'Low' },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Work Orders</h1>
                    <p className="text-gray-500 mt-1">Manage corrective maintenance requests</p>
                </div>
                <Button onClick={() => setShowCreateModal(true)}>
                    <PlusIcon className="w-5 h-5 mr-2" />
                    New Work Order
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
                                placeholder="Search work orders..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg 
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <Button onClick={handleSearch}>Search</Button>
                    </div>

                    <Button variant="secondary" onClick={() => setShowFilters(!showFilters)}>
                        <FunnelIcon className="w-5 h-5 mr-2" />
                        Filters
                    </Button>
                </div>

                {showFilters && (
                    <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Select
                            label="Status"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            options={statusOptions}
                        />
                        <Select
                            label="Priority"
                            value={priorityFilter}
                            onChange={(e) => setPriorityFilter(e.target.value)}
                            options={priorityOptions}
                        />
                    </div>
                )}
            </Card>

            {/* Work Orders Table */}
            <Card padding="none">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100">
                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Title</th>
                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Asset</th>
                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Technician</th>
                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Status</th>
                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Priority</th>
                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Due Date</th>
                                <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan={7} className="py-12 text-center">
                                        <div className="flex justify-center">
                                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                                        </div>
                                    </td>
                                </tr>
                            ) : workOrders.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="py-12 text-center text-gray-500">
                                        No work orders found
                                    </td>
                                </tr>
                            ) : (
                                workOrders.map((wo) => (
                                    <tr key={wo.id} className="border-b border-gray-50 hover:bg-gray-50">
                                        <td className="py-3 px-4">
                                            <Link
                                                to={`/work-orders/${wo.id}`}
                                                className="text-gray-800 font-medium hover:text-blue-600"
                                            >
                                                {wo.title}
                                            </Link>
                                            {wo.pmId && (
                                                <span className="ml-2 text-xs text-purple-600 bg-purple-50 px-1.5 py-0.5 rounded">
                                                    PM
                                                </span>
                                            )}
                                        </td>
                                        <td className="py-3 px-4 text-gray-600">{wo.asset?.name || 'N/A'}</td>
                                        <td className="py-3 px-4 text-gray-600">{wo.technician?.name || 'Unassigned'}</td>
                                        <td className="py-3 px-4">
                                            <Badge variant={getStatusBadgeVariant(wo.status)}>
                                                {wo.status.replace('_', ' ')}
                                            </Badge>
                                        </td>
                                        <td className="py-3 px-4">
                                            <Badge variant={getPriorityBadgeVariant(wo.priority)}>{wo.priority}</Badge>
                                        </td>
                                        <td className="py-3 px-4 text-gray-500 text-sm">
                                            {wo.dueDate ? format(new Date(wo.dueDate), 'MMM d, yyyy') : '-'}
                                        </td>
                                        <td className="py-3 px-4">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link
                                                    to={`/work-orders/${wo.id}`}
                                                    className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded"
                                                >
                                                    <EyeIcon className="w-4 h-4" />
                                                </Link>
                                                <Link
                                                    to={`/work-orders/${wo.id}/edit`}
                                                    className="p-1.5 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded"
                                                >
                                                    <PencilIcon className="w-4 h-4" />
                                                </Link>
                                                <button
                                                    onClick={() => setDeleteId(wo.id)}
                                                    className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded"
                                                >
                                                    <TrashIcon className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {pagination.totalPages > 1 && (
                    <div className="px-4 border-t border-gray-100">
                        <Pagination
                            currentPage={pagination.page}
                            totalPages={pagination.totalPages}
                            totalItems={pagination.total}
                            itemsPerPage={pagination.limit}
                            onPageChange={handlePageChange}
                        />
                    </div>
                )}
            </Card>

            {/* Create Modal */}
            <Modal
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                title="Create Work Order"
                size="lg"
            >
                <div className="space-y-4">
                    <Input
                        label="Title"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="Enter work order title"
                    />
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            placeholder="Enter description"
                            rows={3}
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg 
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <Select
                            label="Priority"
                            value={formData.priority}
                            onChange={(e) => setFormData({ ...formData, priority: e.target.value as Priority })}
                            options={[
                                { value: 'HIGH', label: 'High' },
                                { value: 'MEDIUM', label: 'Medium' },
                                { value: 'LOW', label: 'Low' },
                            ]}
                        />
                        <Input
                            label="Due Date"
                            type="date"
                            value={formData.dueDate}
                            onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <Select
                            label="Asset"
                            value={formData.assetId}
                            onChange={(e) => setFormData({ ...formData, assetId: e.target.value })}
                            options={[
                                { value: '', label: 'Select Asset' },
                                ...assets.map((a) => ({ value: a.id, label: a.name })),
                            ]}
                        />
                        <Select
                            label="Technician"
                            value={formData.technicianId}
                            onChange={(e) => setFormData({ ...formData, technicianId: e.target.value })}
                            options={[
                                { value: '', label: 'Select Technician' },
                                ...technicians.map((t) => ({ value: t.id, label: t.name })),
                            ]}
                        />
                    </div>
                </div>
                <ModalFooter>
                    <Button variant="secondary" onClick={() => setShowCreateModal(false)}>
                        Cancel
                    </Button>
                    <Button onClick={handleCreate} isLoading={formLoading} disabled={!formData.title}>
                        Create Work Order
                    </Button>
                </ModalFooter>
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={!!deleteId}
                onClose={() => setDeleteId(null)}
                title="Delete Work Order"
                size="sm"
            >
                <p className="text-gray-600">
                    Are you sure you want to delete this work order? This action cannot be undone.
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
