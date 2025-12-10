
interface BadgeProps {
    children: React.ReactNode;
    variant?: 'success' | 'warning' | 'danger' | 'info' | 'gray';
    size?: 'sm' | 'md';
}

export default function Badge({ children, variant = 'gray', size = 'sm' }: BadgeProps) {
    const variants = {
        success: 'bg-green-100 text-green-800',
        warning: 'bg-yellow-100 text-yellow-800',
        danger: 'bg-red-100 text-red-800',
        info: 'bg-blue-100 text-blue-800',
        gray: 'bg-gray-100 text-gray-800',
    };

    const sizes = {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-2.5 py-1 text-sm',
    };

    return (
        <span
            className={`
        inline-flex items-center font-medium rounded-full
        ${variants[variant]}
        ${sizes[size]}
      `}
        >
            {children}
        </span>
    );
}

// Helper functions for status/priority badges
export function getStatusBadgeVariant(status: string): BadgeProps['variant'] {
    switch (status) {
        case 'NEW':
            return 'info';
        case 'IN_PROGRESS':
            return 'warning';
        case 'COMPLETED':
            return 'success';
        case 'VERIFIED':
            return 'success';
        default:
            return 'gray';
    }
}

export function getPriorityBadgeVariant(priority: string): BadgeProps['variant'] {
    switch (priority) {
        case 'HIGH':
            return 'danger';
        case 'MEDIUM':
            return 'warning';
        case 'LOW':
            return 'info';
        default:
            return 'gray';
    }
}

export function getAssetStatusVariant(status: string): BadgeProps['variant'] {
    switch (status) {
        case 'OPERATIONAL':
            return 'success';
        case 'UNDER_MAINTENANCE':
            return 'warning';
        case 'OUT_OF_SERVICE':
            return 'danger';
        default:
            return 'gray';
    }
}
