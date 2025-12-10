import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    PointElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    PointElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

interface BarChartProps {
    data: { month: string; count: number }[];
    title?: string;
}

export function WorkOrdersBarChart({ data, title = 'Work Orders by Month' }: BarChartProps) {
    const chartData = {
        labels: data.map((d) => d.month),
        datasets: [
            {
                label: 'Work Orders',
                data: data.map((d) => d.count),
                backgroundColor: 'rgba(59, 130, 246, 0.8)',
                borderColor: 'rgba(59, 130, 246, 1)',
                borderWidth: 1,
                borderRadius: 6,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
            title: {
                display: !!title,
                text: title,
                font: {
                    size: 14,
                    weight: 600,
                },
                color: '#374151',
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    stepSize: 1,
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)',
                },
            },
            x: {
                grid: {
                    display: false,
                },
            },
        },
    };

    return (
        <div className="h-64">
            <Bar data={chartData} options={options as any} />
        </div>
    );
}

interface StatusChartProps {
    data: { status: string; count: number }[];
    title?: string;
}

export function StatusDoughnutChart({ data, title = 'Status Breakdown' }: StatusChartProps) {
    const colors = {
        NEW: 'rgba(59, 130, 246, 0.8)',
        IN_PROGRESS: 'rgba(245, 158, 11, 0.8)',
        COMPLETED: 'rgba(16, 185, 129, 0.8)',
        VERIFIED: 'rgba(34, 197, 94, 0.8)',
    };

    const chartData = {
        labels: data.map((d) => d.status.replace('_', ' ')),
        datasets: [
            {
                data: data.map((d) => d.count),
                backgroundColor: data.map((d) => colors[d.status as keyof typeof colors] || 'rgba(156, 163, 175, 0.8)'),
                borderWidth: 0,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'right' as const,
                labels: {
                    boxWidth: 12,
                    padding: 16,
                    font: {
                        size: 12,
                    },
                },
            },
            title: {
                display: !!title,
                text: title,
                font: {
                    size: 14,
                    weight: 600,
                },
                color: '#374151',
            },
        },
        cutout: '65%',
    };

    return (
        <div className="h-64">
            <Doughnut data={chartData} options={options as any} />
        </div>
    );
}
