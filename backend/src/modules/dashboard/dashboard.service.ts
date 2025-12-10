import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { WOStatus } from '@prisma/client';
import { subMonths, startOfMonth, endOfMonth, format } from 'date-fns';

@Injectable()
export class DashboardService {
    constructor(private prisma: PrismaService) { }

    async getStats() {
        const [
            totalWorkOrders,
            pendingWorkOrders,
            totalAssets,
            totalTechnicians,
            activeSchedules,
        ] = await Promise.all([
            this.prisma.workOrder.count(),
            this.prisma.workOrder.count({
                where: {
                    status: {
                        in: [WOStatus.NEW, WOStatus.IN_PROGRESS],
                    },
                },
            }),
            this.prisma.asset.count(),
            this.prisma.user.count({
                where: { role: 'TECHNICIAN' },
            }),
            this.prisma.preventiveMaintenance.count({
                where: { isActive: true },
            }),
        ]);

        return {
            totalWorkOrders,
            pendingWorkOrders,
            totalAssets,
            totalTechnicians,
            activeSchedules,
        };
    }

    async getRecentWorkOrders(limit: number = 5) {
        return this.prisma.workOrder.findMany({
            where: {
                pmId: null, // Only corrective (not from PM)
            },
            include: {
                asset: {
                    select: { id: true, name: true },
                },
                technician: {
                    select: { id: true, name: true },
                },
            },
            orderBy: { createdAt: 'desc' },
            take: limit,
        });
    }

    async getChartData() {
        const months: { month: string; count: number }[] = [];
        const today = new Date();

        // Get data for the last 6 months
        for (let i = 5; i >= 0; i--) {
            const monthDate = subMonths(today, i);
            const start = startOfMonth(monthDate);
            const end = endOfMonth(monthDate);

            const count = await this.prisma.workOrder.count({
                where: {
                    createdAt: {
                        gte: start,
                        lte: end,
                    },
                },
            });

            months.push({
                month: format(monthDate, 'MMM yyyy'),
                count,
            });
        }

        return months;
    }

    async getWorkOrdersByStatus() {
        const statuses = Object.values(WOStatus);
        const data = await Promise.all(
            statuses.map(async (status) => {
                const count = await this.prisma.workOrder.count({
                    where: { status },
                });
                return { status, count };
            }),
        );
        return data;
    }
}
