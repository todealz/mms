import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePMDto, UpdatePMDto, CalendarQueryDto } from './dto/pm.dto';
import { Frequency, Priority } from '@prisma/client';
import { addDays, addWeeks, addMonths, addQuarters, addYears, startOfMonth, endOfMonth } from 'date-fns';

@Injectable()
export class PreventiveMaintenanceService {
    constructor(private prisma: PrismaService) { }

    // Calculate next due date based on frequency
    private calculateNextDueDate(currentDate: Date, frequency: Frequency): Date {
        switch (frequency) {
            case Frequency.DAILY:
                return addDays(currentDate, 1);
            case Frequency.WEEKLY:
                return addWeeks(currentDate, 1);
            case Frequency.MONTHLY:
                return addMonths(currentDate, 1);
            case Frequency.QUARTERLY:
                return addQuarters(currentDate, 1);
            case Frequency.YEARLY:
                return addYears(currentDate, 1);
            default:
                return addMonths(currentDate, 1);
        }
    }

    async create(dto: CreatePMDto) {
        // Verify asset exists
        const asset = await this.prisma.asset.findUnique({
            where: { id: dto.assetId },
        });

        if (!asset) {
            throw new NotFoundException(`Asset with ID ${dto.assetId} not found`);
        }

        return this.prisma.preventiveMaintenance.create({
            data: {
                title: dto.title,
                description: dto.description,
                assetId: dto.assetId,
                frequency: dto.frequency,
                nextDueDate: new Date(dto.nextDueDate),
                isActive: dto.isActive ?? true,
            },
            include: {
                asset: true,
            },
        });
    }

    async findAll() {
        return this.prisma.preventiveMaintenance.findMany({
            include: {
                asset: true,
            },
            orderBy: { nextDueDate: 'asc' },
        });
    }

    async findOne(id: string) {
        const pm = await this.prisma.preventiveMaintenance.findUnique({
            where: { id },
            include: {
                asset: true,
            },
        });

        if (!pm) {
            throw new NotFoundException(`Preventive maintenance schedule with ID ${id} not found`);
        }

        return pm;
    }

    async update(id: string, dto: UpdatePMDto) {
        await this.findOne(id);

        return this.prisma.preventiveMaintenance.update({
            where: { id },
            data: {
                title: dto.title,
                description: dto.description,
                frequency: dto.frequency,
                nextDueDate: dto.nextDueDate ? new Date(dto.nextDueDate) : undefined,
                isActive: dto.isActive,
            },
            include: {
                asset: true,
            },
        });
    }

    async remove(id: string) {
        await this.findOne(id);
        return this.prisma.preventiveMaintenance.delete({ where: { id } });
    }

    // Get calendar view of PM schedules
    async getCalendarView(query: CalendarQueryDto) {
        const startDate = query.startDate
            ? new Date(query.startDate)
            : startOfMonth(new Date());
        const endDate = query.endDate
            ? new Date(query.endDate)
            : endOfMonth(new Date());

        const schedules = await this.prisma.preventiveMaintenance.findMany({
            where: {
                isActive: true,
                nextDueDate: {
                    gte: startDate,
                    lte: endDate,
                },
            },
            include: {
                asset: true,
            },
            orderBy: { nextDueDate: 'asc' },
        });

        // Format for calendar display
        return schedules.map((pm) => ({
            id: pm.id,
            title: pm.title,
            date: pm.nextDueDate,
            asset: pm.asset?.name,
            frequency: pm.frequency,
        }));
    }

    // Generate work orders for due PM schedules
    async generateDueWorkOrders() {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Find all due PM schedules
        const duePMs = await this.prisma.preventiveMaintenance.findMany({
            where: {
                isActive: true,
                nextDueDate: {
                    lte: today,
                },
            },
            include: {
                asset: true,
            },
        });

        const generatedWorkOrders: Awaited<ReturnType<typeof this.prisma.workOrder.create>>[] = [];

        for (const pm of duePMs) {
            // Create work order from PM
            const workOrder = await this.prisma.workOrder.create({
                data: {
                    title: `[PM] ${pm.title}`,
                    description: pm.description || `Scheduled preventive maintenance for ${pm.asset?.name}`,
                    priority: Priority.MEDIUM,
                    assetId: pm.assetId,
                    pmId: pm.id,
                    dueDate: pm.nextDueDate,
                },
            });

            // Update PM with next due date
            const nextDueDate = this.calculateNextDueDate(pm.nextDueDate, pm.frequency);
            await this.prisma.preventiveMaintenance.update({
                where: { id: pm.id },
                data: {
                    lastCompleted: today,
                    nextDueDate,
                },
            });

            generatedWorkOrders.push(workOrder);
        }

        return {
            message: `Generated ${generatedWorkOrders.length} work orders`,
            workOrders: generatedWorkOrders,
        };
    }

    async count() {
        return this.prisma.preventiveMaintenance.count({
            where: { isActive: true },
        });
    }
}
