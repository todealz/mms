import { useEffect, useState } from 'react';
import {
    PlusIcon,
    CalendarDaysIcon,
    ListBulletIcon,
    PlayIcon,
    TrashIcon,
} from '@heroicons/react/24/outline';
import Card, { CardHeader } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Badge from '../../components/ui/Badge';
import Modal, { ModalFooter } from '../../components/ui/Modal';
import { pmService, assetService } from '../../services';
import type { PreventiveMaintenance, Asset, Frequency } from '../../types';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, isSameDay } from 'date-fns';

export default function PreventiveMaintenancePage() {
    const [schedules, setSchedules] = useState<PreventiveMaintenance[]>([]);
    const [calendarEvents, setCalendarEvents] = useState<any[]>([]);
    const [assets, setAssets] = useState<Asset[]>([]);
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [deleteId, setDeleteId] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        assetId: '',
        frequency: 'MONTHLY' as Frequency,
        nextDueDate: '',
        isActive: true,
    });
    const [formLoading, setFormLoading] = useState(false);

    useEffect(() => {
        loadData();
    }, [currentMonth]);

    const loadData = async () => {
        try {
            setLoading(true);
            const [schedulesData, assetsData, calendarData] = await Promise.all([
                pmService.getAll(),
                assetService.getAll(),
                pmService.getCalendar(
                    startOfMonth(currentMonth).toISOString(),
                    endOfMonth(currentMonth).toISOString()
                ),
            ]);
            setSchedules(schedulesData);
            setAssets(assetsData);
            setCalendarEvents(calendarData);
        } catch (error) {
            console.error('Failed to load data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async () => {
        try {
            setFormLoading(true);
            await pmService.create(formData);
            setShowCreateModal(false);
            setFormData({
                title: '',
                description: '',
                assetId: '',
                frequency: 'MONTHLY',
                nextDueDate: '',
                isActive: true,
            });
            loadData();
        } catch (error) {
            console.error('Failed to create PM schedule:', error);
        } finally {
            setFormLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!deleteId) return;
        try {
            await pmService.delete(deleteId);
            setDeleteId(null);
            loadData();
        } catch (error) {
            console.error('Failed to delete:', error);
        }
    };

    const handleGenerateWorkOrders = async () => {
        try {
            const result = await pmService.generateWorkOrders();
            alert(result.message);
            loadData();
        } catch (error) {
            console.error('Failed to generate work orders:', error);
        }
    };

    const frequencyOptions = [
        { value: 'DAILY', label: 'Daily' },
        { value: 'WEEKLY', label: 'Weekly' },
        { value: 'MONTHLY', label: 'Monthly' },
        { value: 'QUARTERLY', label: 'Quarterly' },
        { value: 'YEARLY', label: 'Yearly' },
    ];

    const getFrequencyColor = (freq: Frequency) => {
        switch (freq) {
            case 'DAILY': return 'bg-red-100 text-red-800';
            case 'WEEKLY': return 'bg-orange-100 text-orange-800';
            case 'MONTHLY': return 'bg-blue-100 text-blue-800';
            case 'QUARTERLY': return 'bg-purple-100 text-purple-800';
            case 'YEARLY': return 'bg-green-100 text-green-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    // Calendar helpers
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
    const startPadding = monthStart.getDay();

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Preventive Maintenance</h1>
                    <p className="text-gray-500 mt-1">Schedule and manage preventive maintenance tasks</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="secondary" onClick={handleGenerateWorkOrders}>
                        <PlayIcon className="w-5 h-5 mr-2" />
                        Generate Due WOs
                    </Button>
                    <Button onClick={() => setShowCreateModal(true)}>
                        <PlusIcon className="w-5 h-5 mr-2" />
                        New Schedule
                    </Button>
                </div>
            </div>

            {/* View Toggle */}
            <div className="flex gap-2">
                <Button
                    variant={viewMode === 'list' ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                >
                    <ListBulletIcon className="w-5 h-5 mr-1" />
                    List
                </Button>
                <Button
                    variant={viewMode === 'calendar' ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => setViewMode('calendar')}
                >
                    <CalendarDaysIcon className="w-5 h-5 mr-1" />
                    Calendar
                </Button>
            </div>

            {loading ? (
                <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            ) : viewMode === 'list' ? (
                /* List View */
                <Card padding="none">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-100">
                                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Title</th>
                                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Asset</th>
                                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Frequency</th>
                                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Next Due</th>
                                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Status</th>
                                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {schedules.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="py-12 text-center text-gray-500">
                                            No PM schedules found
                                        </td>
                                    </tr>
                                ) : (
                                    schedules.map((pm) => (
                                        <tr key={pm.id} className="border-b border-gray-50 hover:bg-gray-50">
                                            <td className="py-3 px-4 font-medium text-gray-800">{pm.title}</td>
                                            <td className="py-3 px-4 text-gray-600">{pm.asset?.name || 'N/A'}</td>
                                            <td className="py-3 px-4">
                                                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getFrequencyColor(pm.frequency)}`}>
                                                    {pm.frequency}
                                                </span>
                                            </td>
                                            <td className="py-3 px-4 text-gray-600">
                                                {format(new Date(pm.nextDueDate), 'MMM d, yyyy')}
                                            </td>
                                            <td className="py-3 px-4">
                                                <Badge variant={pm.isActive ? 'success' : 'gray'}>
                                                    {pm.isActive ? 'Active' : 'Inactive'}
                                                </Badge>
                                            </td>
                                            <td className="py-3 px-4 text-right">
                                                <Button variant="ghost" size="sm" onClick={() => setDeleteId(pm.id)}>
                                                    <TrashIcon className="w-4 h-4 text-red-500" />
                                                </Button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </Card>
            ) : (
                /* Calendar View */
                <Card>
                    <div className="flex items-center justify-between mb-4">
                        <Button variant="ghost" onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() - 1)))}>
                            ← Prev
                        </Button>
                        <h3 className="text-lg font-semibold text-gray-800">
                            {format(currentMonth, 'MMMM yyyy')}
                        </h3>
                        <Button variant="ghost" onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() + 1)))}>
                            Next →
                        </Button>
                    </div>

                    <div className="grid grid-cols-7 gap-1">
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                            <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                                {day}
                            </div>
                        ))}

                        {Array.from({ length: startPadding }).map((_, i) => (
                            <div key={`pad-${i}`} className="h-24 bg-gray-50 rounded" />
                        ))}

                        {days.map((day) => {
                            const dayEvents = calendarEvents.filter((e) =>
                                isSameDay(new Date(e.date), day)
                            );
                            return (
                                <div
                                    key={day.toISOString()}
                                    className={`h-24 border rounded p-1 overflow-hidden
                    ${isToday(day) ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-100'}
                  `}
                                >
                                    <p className={`text-sm font-medium mb-1 ${isToday(day) ? 'text-blue-600' : 'text-gray-700'}`}>
                                        {format(day, 'd')}
                                    </p>
                                    {dayEvents.slice(0, 2).map((event) => (
                                        <div
                                            key={event.id}
                                            className={`text-xs px-1 py-0.5 rounded truncate mb-0.5 ${getFrequencyColor(event.frequency)}`}
                                        >
                                            {event.title}
                                        </div>
                                    ))}
                                    {dayEvents.length > 2 && (
                                        <p className="text-xs text-gray-500">+{dayEvents.length - 2} more</p>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </Card>
            )}

            {/* Create Modal */}
            <Modal
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                title="Create PM Schedule"
                size="lg"
            >
                <div className="space-y-4">
                    <Input
                        label="Title"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="Monthly pump inspection"
                    />
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            placeholder="Describe the maintenance tasks..."
                            rows={2}
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg 
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <Select
                        label="Asset"
                        value={formData.assetId}
                        onChange={(e) => setFormData({ ...formData, assetId: e.target.value })}
                        options={[
                            { value: '', label: 'Select Asset' },
                            ...assets.map((a) => ({ value: a.id, label: a.name })),
                        ]}
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <Select
                            label="Frequency"
                            value={formData.frequency}
                            onChange={(e) => setFormData({ ...formData, frequency: e.target.value as Frequency })}
                            options={frequencyOptions}
                        />
                        <Input
                            label="Next Due Date"
                            type="date"
                            value={formData.nextDueDate}
                            onChange={(e) => setFormData({ ...formData, nextDueDate: e.target.value })}
                        />
                    </div>
                </div>
                <ModalFooter>
                    <Button variant="secondary" onClick={() => setShowCreateModal(false)}>
                        Cancel
                    </Button>
                    <Button
                        onClick={handleCreate}
                        isLoading={formLoading}
                        disabled={!formData.title || !formData.assetId || !formData.nextDueDate}
                    >
                        Create Schedule
                    </Button>
                </ModalFooter>
            </Modal>

            {/* Delete Modal */}
            <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Schedule" size="sm">
                <p className="text-gray-600">Are you sure you want to delete this PM schedule?</p>
                <ModalFooter>
                    <Button variant="secondary" onClick={() => setDeleteId(null)}>Cancel</Button>
                    <Button variant="danger" onClick={handleDelete}>Delete</Button>
                </ModalFooter>
            </Modal>
        </div>
    );
}
