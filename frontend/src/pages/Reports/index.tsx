import { useEffect, useState } from 'react';
import {
    DocumentArrowDownIcon,
    ClipboardDocumentListIcon,
    CurrencyDollarIcon,
    ClockIcon,
} from '@heroicons/react/24/outline';
import Card, { CardHeader } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { reportService } from '../../services';
import { format } from 'date-fns';

export default function ReportsPage() {
    const [workOrdersReport, setWorkOrdersReport] = useState<any[]>([]);
    const [costReport, setCostReport] = useState<any[]>([]);
    const [downtimeReport, setDowntimeReport] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'work-orders' | 'cost' | 'downtime'>('work-orders');

    useEffect(() => {
        loadReports();
    }, []);

    const loadReports = async () => {
        try {
            setLoading(true);
            const [woData, costData, downtimeData] = await Promise.all([
                reportService.getWorkOrdersReport(),
                reportService.getMaintenanceCostReport(),
                reportService.getDowntimeReport(),
            ]);
            setWorkOrdersReport(woData);
            setCostReport(costData);
            setDowntimeReport(downtimeData);
        } catch (error) {
            console.error('Failed to load reports:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleExportCSV = async () => {
        try {
            await reportService.downloadWorkOrdersCSV();
        } catch (error) {
            console.error('Failed to export CSV:', error);
        }
    };

    const handleExportPDF = async () => {
        try {
            await reportService.downloadWorkOrdersPDF();
        } catch (error) {
            console.error('Failed to export PDF:', error);
        }
    };

    const tabs = [
        { id: 'work-orders', label: 'Work Orders', icon: ClipboardDocumentListIcon },
        { id: 'cost', label: 'Maintenance Cost', icon: CurrencyDollarIcon },
        { id: 'downtime', label: 'Downtime', icon: ClockIcon },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Reports</h1>
                    <p className="text-gray-500 mt-1">Generate and export maintenance reports</p>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 border-b border-gray-200 pb-2">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`
              flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm
              transition-all duration-200
              ${activeTab === tab.id
                                ? 'bg-blue-50 text-blue-600'
                                : 'text-gray-600 hover:bg-gray-50'
                            }
            `}
                    >
                        <tab.icon className="w-5 h-5" />
                        {tab.label}
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            ) : (
                <>
                    {/* Work Orders Report */}
                    {activeTab === 'work-orders' && (
                        <Card>
                            <CardHeader
                                title="Work Orders Report"
                                subtitle={`${workOrdersReport.length} total work orders`}
                                action={
                                    <div className="flex gap-2">
                                        <Button variant="secondary" size="sm" onClick={handleExportCSV}>
                                            <DocumentArrowDownIcon className="w-4 h-4 mr-1" />
                                            CSV
                                        </Button>
                                        <Button variant="secondary" size="sm" onClick={handleExportPDF}>
                                            <DocumentArrowDownIcon className="w-4 h-4 mr-1" />
                                            PDF
                                        </Button>
                                    </div>
                                }
                            />

                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-gray-100">
                                            <th className="text-left py-2 px-3 text-sm font-medium text-gray-500">Title</th>
                                            <th className="text-left py-2 px-3 text-sm font-medium text-gray-500">Status</th>
                                            <th className="text-left py-2 px-3 text-sm font-medium text-gray-500">Priority</th>
                                            <th className="text-left py-2 px-3 text-sm font-medium text-gray-500">Asset</th>
                                            <th className="text-left py-2 px-3 text-sm font-medium text-gray-500">Technician</th>
                                            <th className="text-right py-2 px-3 text-sm font-medium text-gray-500">Cost</th>
                                            <th className="text-right py-2 px-3 text-sm font-medium text-gray-500">Downtime</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {workOrdersReport.slice(0, 20).map((wo, i) => (
                                            <tr key={i} className="border-b border-gray-50">
                                                <td className="py-2 px-3 text-sm text-gray-800">{wo.title}</td>
                                                <td className="py-2 px-3 text-sm text-gray-600">{wo.status}</td>
                                                <td className="py-2 px-3 text-sm text-gray-600">{wo.priority}</td>
                                                <td className="py-2 px-3 text-sm text-gray-600">{wo.asset}</td>
                                                <td className="py-2 px-3 text-sm text-gray-600">{wo.technician}</td>
                                                <td className="py-2 px-3 text-sm text-gray-600 text-right">
                                                    ${wo.cost.toFixed(2)}
                                                </td>
                                                <td className="py-2 px-3 text-sm text-gray-600 text-right">
                                                    {wo.downtime} min
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                    <tfoot>
                                        <tr className="bg-gray-50">
                                            <td colSpan={5} className="py-2 px-3 text-sm font-medium text-gray-700">
                                                Total
                                            </td>
                                            <td className="py-2 px-3 text-sm font-medium text-gray-700 text-right">
                                                ${workOrdersReport.reduce((sum, wo) => sum + wo.cost, 0).toFixed(2)}
                                            </td>
                                            <td className="py-2 px-3 text-sm font-medium text-gray-700 text-right">
                                                {workOrdersReport.reduce((sum, wo) => sum + wo.downtime, 0)} min
                                            </td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>
                        </Card>
                    )}

                    {/* Maintenance Cost Report */}
                    {activeTab === 'cost' && (
                        <Card>
                            <CardHeader
                                title="Maintenance Cost by Asset"
                                subtitle="Total maintenance costs per asset"
                            />

                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-gray-100">
                                            <th className="text-left py-2 px-3 text-sm font-medium text-gray-500">Asset</th>
                                            <th className="text-left py-2 px-3 text-sm font-medium text-gray-500">Location</th>
                                            <th className="text-left py-2 px-3 text-sm font-medium text-gray-500">Serial</th>
                                            <th className="text-right py-2 px-3 text-sm font-medium text-gray-500">Work Orders</th>
                                            <th className="text-right py-2 px-3 text-sm font-medium text-gray-500">Total Cost</th>
                                            <th className="text-right py-2 px-3 text-sm font-medium text-gray-500">Downtime</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {costReport.map((asset, i) => (
                                            <tr key={i} className="border-b border-gray-50">
                                                <td className="py-2 px-3 text-sm font-medium text-gray-800">{asset.name}</td>
                                                <td className="py-2 px-3 text-sm text-gray-600">{asset.location}</td>
                                                <td className="py-2 px-3 text-sm text-gray-600">{asset.serialNumber}</td>
                                                <td className="py-2 px-3 text-sm text-gray-600 text-right">
                                                    {asset.workOrderCount}
                                                </td>
                                                <td className="py-2 px-3 text-sm text-gray-600 text-right">
                                                    <span className={asset.totalCost > 1000 ? 'text-red-600 font-medium' : ''}>
                                                        ${asset.totalCost.toFixed(2)}
                                                    </span>
                                                </td>
                                                <td className="py-2 px-3 text-sm text-gray-600 text-right">
                                                    {asset.totalDowntime} min
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </Card>
                    )}

                    {/* Downtime Report */}
                    {activeTab === 'downtime' && downtimeReport && (
                        <div className="space-y-6">
                            {/* Summary Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <Card>
                                    <p className="text-sm text-gray-500">Total Downtime</p>
                                    <p className="text-3xl font-bold text-gray-800 mt-1">
                                        {downtimeReport.totalDowntime} min
                                    </p>
                                    <p className="text-sm text-gray-500 mt-1">
                                        {downtimeReport.totalHours} hours
                                    </p>
                                </Card>
                                <Card>
                                    <p className="text-sm text-gray-500">Work Orders with Downtime</p>
                                    <p className="text-3xl font-bold text-gray-800 mt-1">
                                        {downtimeReport.workOrders?.length || 0}
                                    </p>
                                </Card>
                                <Card>
                                    <p className="text-sm text-gray-500">Avg Downtime per WO</p>
                                    <p className="text-3xl font-bold text-gray-800 mt-1">
                                        {downtimeReport.workOrders?.length
                                            ? (downtimeReport.totalDowntime / downtimeReport.workOrders.length).toFixed(0)
                                            : 0}{' '}
                                        min
                                    </p>
                                </Card>
                            </div>

                            {/* Downtime Details */}
                            <Card>
                                <CardHeader title="Downtime Details" subtitle="Work orders with recorded downtime" />

                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="border-b border-gray-100">
                                                <th className="text-left py-2 px-3 text-sm font-medium text-gray-500">Title</th>
                                                <th className="text-left py-2 px-3 text-sm font-medium text-gray-500">Asset</th>
                                                <th className="text-right py-2 px-3 text-sm font-medium text-gray-500">Downtime</th>
                                                <th className="text-left py-2 px-3 text-sm font-medium text-gray-500">Completed</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {downtimeReport.workOrders?.slice(0, 20).map((wo: any, i: number) => (
                                                <tr key={i} className="border-b border-gray-50">
                                                    <td className="py-2 px-3 text-sm text-gray-800">{wo.title}</td>
                                                    <td className="py-2 px-3 text-sm text-gray-600">{wo.asset}</td>
                                                    <td className="py-2 px-3 text-sm font-medium text-gray-800 text-right">
                                                        {wo.downtime} min
                                                    </td>
                                                    <td className="py-2 px-3 text-sm text-gray-600">
                                                        {wo.completedAt
                                                            ? format(new Date(wo.completedAt), 'MMM d, yyyy')
                                                            : '-'}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </Card>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
