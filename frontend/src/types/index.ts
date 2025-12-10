// Types for MMS Application

export type Role = 'ADMIN' | 'TECHNICIAN' | 'VIEWER';
export type AssetStatus = 'OPERATIONAL' | 'UNDER_MAINTENANCE' | 'OUT_OF_SERVICE';
export type Priority = 'HIGH' | 'MEDIUM' | 'LOW';
export type WOStatus = 'NEW' | 'IN_PROGRESS' | 'COMPLETED' | 'VERIFIED';
export type Frequency = 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY';

export interface User {
    id: string;
    name: string;
    email: string;
    phone?: string;
    role: Role;
    specialties: string[];
    availability: boolean;
    createdAt: string;
    updatedAt: string;
    _count?: {
        workOrders: number;
    };
}

export interface Asset {
    id: string;
    name: string;
    location: string;
    serialNumber: string;
    purchaseDate?: string;
    supplier?: string;
    status: AssetStatus;
    imageUrl?: string;
    createdAt: string;
    updatedAt: string;
    attachments?: Attachment[];
    _count?: {
        workOrders: number;
        pmSchedules: number;
    };
}

export interface WorkOrder {
    id: string;
    title: string;
    description?: string;
    priority: Priority;
    status: WOStatus;
    dueDate?: string;
    completedAt?: string;
    cost?: number;
    downtime?: number;
    images: string[];
    pmId?: string;
    assetId?: string;
    asset?: Asset;
    technicianId?: string;
    technician?: User;
    createdAt: string;
    updatedAt: string;
}

export interface PreventiveMaintenance {
    id: string;
    title: string;
    description?: string;
    frequency: Frequency;
    nextDueDate: string;
    lastCompleted?: string;
    isActive: boolean;
    assetId: string;
    asset?: Asset;
    createdAt: string;
    updatedAt: string;
}

export interface Attachment {
    id: string;
    filename: string;
    url: string;
    fileType?: string;
    fileSize?: number;
    createdAt: string;
}

export interface DashboardStats {
    totalWorkOrders: number;
    pendingWorkOrders: number;
    totalAssets: number;
    totalTechnicians: number;
    activeSchedules: number;
}

export interface ChartDataPoint {
    month: string;
    count: number;
}

export interface PaginatedResponse<T> {
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

// Form types
export interface WorkOrderFormData {
    title: string;
    description?: string;
    priority: Priority;
    dueDate?: string;
    assetId?: string;
    technicianId?: string;
}

export interface AssetFormData {
    name: string;
    location: string;
    serialNumber: string;
    purchaseDate?: string;
    supplier?: string;
    status: AssetStatus;
}

export interface TechnicianFormData {
    name: string;
    email: string;
    phone?: string;
    specialties: string[];
    availability: boolean;
}

export interface PMFormData {
    title: string;
    description?: string;
    assetId: string;
    frequency: Frequency;
    nextDueDate: string;
    isActive: boolean;
}
