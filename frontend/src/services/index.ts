import api from './api';
import type {
    WorkOrder,
    Asset,
    User,
    PreventiveMaintenance,
    DashboardStats,
    ChartDataPoint,
    PaginatedResponse,
    WorkOrderFormData,
    AssetFormData,
    TechnicianFormData,
    PMFormData,
    WOStatus,
} from '../types';

// ============================================
// DASHBOARD
// ============================================
export const dashboardService = {
    getStats: () => api.get<DashboardStats>('/dashboard/stats').then((r) => r.data),
    getRecentWorkOrders: (limit = 5) =>
        api.get<WorkOrder[]>(`/dashboard/recent-work-orders?limit=${limit}`).then((r) => r.data),
    getChartData: () => api.get<ChartDataPoint[]>('/dashboard/chart-data').then((r) => r.data),
    getStatusBreakdown: () =>
        api.get<{ status: WOStatus; count: number }[]>('/dashboard/status-breakdown').then((r) => r.data),
};

// ============================================
// WORK ORDERS
// ============================================
export const workOrderService = {
    getAll: (params?: {
        search?: string;
        status?: string;
        priority?: string;
        page?: number;
        limit?: number;
    }) => api.get<PaginatedResponse<WorkOrder>>('/work-orders', { params }).then((r) => r.data),

    getById: (id: string) => api.get<WorkOrder>(`/work-orders/${id}`).then((r) => r.data),

    create: (data: WorkOrderFormData) =>
        api.post<WorkOrder>('/work-orders', data).then((r) => r.data),

    update: (id: string, data: Partial<WorkOrderFormData>) =>
        api.patch<WorkOrder>(`/work-orders/${id}`, data).then((r) => r.data),

    updateStatus: (id: string, status: WOStatus) =>
        api.patch<WorkOrder>(`/work-orders/${id}/status`, { status }).then((r) => r.data),

    delete: (id: string) => api.delete(`/work-orders/${id}`).then((r) => r.data),
};

// ============================================
// ASSETS
// ============================================
export const assetService = {
    getAll: (params?: { search?: string; status?: string; location?: string }) =>
        api.get<Asset[]>('/assets', { params }).then((r) => r.data),

    getById: (id: string) => api.get<Asset>(`/assets/${id}`).then((r) => r.data),

    create: (data: AssetFormData) => api.post<Asset>('/assets', data).then((r) => r.data),

    update: (id: string, data: Partial<AssetFormData>) =>
        api.patch<Asset>(`/assets/${id}`, data).then((r) => r.data),

    delete: (id: string) => api.delete(`/assets/${id}`).then((r) => r.data),

    uploadFile: (id: string, file: File) => {
        const formData = new FormData();
        formData.append('file', file);
        return api
            .post(`/assets/${id}/upload`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            })
            .then((r) => r.data);
    },
};

// ============================================
// TECHNICIANS
// ============================================
export const technicianService = {
    getAll: (params?: { search?: string; available?: boolean; specialty?: string }) =>
        api.get<User[]>('/technicians', { params }).then((r) => r.data),

    getAvailable: () => api.get<User[]>('/technicians/available').then((r) => r.data),

    getById: (id: string) => api.get<User>(`/technicians/${id}`).then((r) => r.data),

    create: (data: TechnicianFormData) =>
        api.post<User>('/technicians', data).then((r) => r.data),

    update: (id: string, data: Partial<TechnicianFormData>) =>
        api.patch<User>(`/technicians/${id}`, data).then((r) => r.data),

    delete: (id: string) => api.delete(`/technicians/${id}`).then((r) => r.data),
};

// ============================================
// PREVENTIVE MAINTENANCE
// ============================================
export const pmService = {
    getAll: () => api.get<PreventiveMaintenance[]>('/preventive-maintenance').then((r) => r.data),

    getCalendar: (startDate?: string, endDate?: string) =>
        api
            .get<{ id: string; title: string; date: string; asset: string; frequency: string }[]>(
                '/preventive-maintenance/calendar',
                { params: { startDate, endDate } }
            )
            .then((r) => r.data),

    getById: (id: string) =>
        api.get<PreventiveMaintenance>(`/preventive-maintenance/${id}`).then((r) => r.data),

    create: (data: PMFormData) =>
        api.post<PreventiveMaintenance>('/preventive-maintenance', data).then((r) => r.data),

    update: (id: string, data: Partial<PMFormData>) =>
        api.patch<PreventiveMaintenance>(`/preventive-maintenance/${id}`, data).then((r) => r.data),

    delete: (id: string) => api.delete(`/preventive-maintenance/${id}`).then((r) => r.data),

    generateWorkOrders: () =>
        api.post('/preventive-maintenance/generate').then((r) => r.data),
};

// ============================================
// REPORTS
// ============================================
export const reportService = {
    getWorkOrdersReport: () => api.get('/reports/work-orders').then((r) => r.data),

    downloadWorkOrdersCSV: () =>
        api.get('/reports/work-orders?format=csv', { responseType: 'blob' }).then((r) => {
            const url = window.URL.createObjectURL(new Blob([r.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `work-orders-${new Date().toISOString().split('T')[0]}.csv`);
            document.body.appendChild(link);
            link.click();
            link.remove();
        }),

    downloadWorkOrdersPDF: () =>
        api.get('/reports/work-orders?format=pdf', { responseType: 'blob' }).then((r) => {
            const url = window.URL.createObjectURL(new Blob([r.data], { type: 'application/pdf' }));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `work-orders-${new Date().toISOString().split('T')[0]}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
        }),

    getMaintenanceCostReport: () => api.get('/reports/maintenance-cost').then((r) => r.data),

    getDowntimeReport: () => api.get('/reports/downtime').then((r) => r.data),
};
