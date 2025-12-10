import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ClipboardDocumentListIcon,
    CubeIcon,
    UsersIcon,
    CalendarDaysIcon,
    ClockIcon,
    ArrowRightIcon,
} from '@heroicons/react/24/outline';
import Card, { CardHeader } from '../../components/ui/Card';
import Badge, { getStatusBadgeVariant, getPriorityBadgeVariant } from '../../components/ui/Badge';
import { WorkOrdersBarChart, StatusDoughnutChart } from '../../components/charts/Charts';
import { dashboardService } from '../../services';
import type { DashboardStats, WorkOrder, ChartDataPoint, WOStatus } from '../../types';
import { format } from 'date-fns';

export default function Dashboard() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [recentWOs, setRecentWOs] = useState<WorkOrder[]>([]);
    const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
    const [statusData, setStatusData] = useState<{ status: WOStatus; count: number }[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {
        try {
            setLoading(true);
            const [statsData, recentData, chartDataRes, statusRes] = await Promise.all([
                dashboardService.getStats(),
                dashboardService.getRecentWorkOrders(5),
                dashboardService.getChartData(),
                dashboardService.getStatusBreakdown(),
            ]);
            setStats(statsData);
            setRecentWOs(recentData);
            setChartData(chartDataRes);
            setStatusData(statusRes);
        } catch (error) {
            console.error('Failed to load dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const statCards = [
        {
            title: 'Total Work Orders',
            value: stats?.totalWorkOrders || 0,
            icon: ClipboardDocumentListIcon,
            color: 'text-blue-600 bg-blue-50',
            link: '/work-orders',
        },
        {
            title: 'Pending Tasks',
            value: stats?.pendingWorkOrders || 0,
            icon: ClockIcon,
            color: 'text-yellow-600 bg-yellow-50',
            link: '/work-orders?status=NEW',
        },
        {
            title: 'Assets',
            value: stats?.totalAssets || 0,
            icon: CubeIcon,
            color: 'text-green-600 bg-green-50',
            link: '/assets',
        },
        {
            title: 'Technicians',
            value: stats?.totalTechnicians || 0,
            icon: UsersIcon,
            color: 'text-purple-600 bg-purple-50',
            link: '/technicians',
        },
        {
            title: 'PM Schedules',
            value: stats?.activeSchedules || 0,
            icon: CalendarDaysIcon,
            color: 'text-indigo-600 bg-indigo-50',
            link: '/preventive-maintenance',
        },
    ];

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
                <p className="text-gray-500 mt-1">Welcome back! Here's what's happening today.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {statCards.map((stat) => (
                    <Link to={stat.link} key={stat.title}>
                        <Card className="hover:shadow-md transition-all duration-200 h-full">
                            <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-xl ${stat.color}`}>
                                    <stat.icon className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">{stat.title}</p>
                                    <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                                </div>
                            </div>
                        </Card>
                    </Link>
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader title="Work Orders by Month" subtitle="Last 6 months" />
                    <WorkOrdersBarChart data={chartData} title="" />
                </Card>

                <Card>
                    <CardHeader title="Status Breakdown" subtitle="Current distribution" />
                    <StatusDoughnutChart data={statusData} title="" />
                </Card>
            </div>

            {/* Recent Work Orders */}
            <Card>
                <CardHeader
                    title="Recent Corrective Work Orders"
                    subtitle="Last 5 work orders"
                    action={
                        <Link
                            to="/work-orders"
                            className="text-sm text-blue-600 hover:text-blue-700 font-medium 
                         flex items-center gap-1"
                        >
                            View all
                            <ArrowRightIcon className="w-4 h-4" />
                        </Link>
                    }
                />

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-100">
                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Title</th>
                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Asset</th>
                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Status</th>
                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Priority</th>
                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Created</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentWOs.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="py-8 text-center text-gray-500">
                                        No work orders found
                                    </td>
                                </tr>
                            ) : (
                                recentWOs.map((wo) => (
                                    <tr key={wo.id} className="border-b border-gray-50 hover:bg-gray-50">
                                        <td className="py-3 px-4">
                                            <Link
                                                to={`/work-orders/${wo.id}`}
                                                className="text-gray-800 font-medium hover:text-blue-600"
                                            >
                                                {wo.title}
                                            </Link>
                                        </td>
                                        <td className="py-3 px-4 text-gray-600">
                                            {wo.asset?.name || 'N/A'}
                                        </td>
                                        <td className="py-3 px-4">
                                            <Badge variant={getStatusBadgeVariant(wo.status)}>
                                                {wo.status.replace('_', ' ')}
                                            </Badge>
                                        </td>
                                        <td className="py-3 px-4">
                                            <Badge variant={getPriorityBadgeVariant(wo.priority)}>
                                                {wo.priority}
                                            </Badge>
                                        </td>
                                        <td className="py-3 px-4 text-gray-500 text-sm">
                                            {format(new Date(wo.createdAt), 'MMM d, yyyy')}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}
