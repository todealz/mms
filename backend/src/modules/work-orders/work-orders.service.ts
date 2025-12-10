import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateWorkOrderDto, UpdateWorkOrderDto, UpdateStatusDto, WorkOrderQueryDto } from './dto/work-order.dto';
import { WOStatus, Prisma } from '@prisma/client';

@Injectable()
export class WorkOrdersService {
    constructor(private prisma: PrismaService) { }

    // Valid status transitions
    private readonly statusTransitions: Record<WOStatus, WOStatus[]> = {
        [WOStatus.NEW]: [WOStatus.IN_PROGRESS],
        [WOStatus.IN_PROGRESS]: [WOStatus.COMPLETED, WOStatus.NEW],
        [WOStatus.COMPLETED]: [WOStatus.VERIFIED, WOStatus.IN_PROGRESS],
        [WOStatus.VERIFIED]: [],
    };

    async create(dto: CreateWorkOrderDto) {
        return this.prisma.workOrder.create({
            data: {
                title: dto.title,
                description: dto.description,
                priority: dto.priority,
                dueDate: dto.dueDate ? new Date(dto.dueDate) : null,
                assetId: dto.assetId,
                technicianId: dto.technicianId,
                images: dto.images || [],
            },
            include: {
                asset: true,
                technician: true,
            },
        });
    }

    async findAll(query: WorkOrderQueryDto) {
        const page = Number(query.page) || 1;
        const limit = Number(query.limit) || 10;
        const skip = (page - 1) * limit;

        const where: Prisma.WorkOrderWhereInput = {};

        if (query.search) {
            where.OR = [
                { title: { contains: query.search, mode: 'insensitive' } },
                { description: { contains: query.search, mode: 'insensitive' } },
            ];
        }

        if (query.status) {
            where.status = query.status;
        }

        if (query.priority) {
            where.priority = query.priority;
        }

        if (query.assetId) {
            where.assetId = query.assetId;
        }

        if (query.technicianId) {
            where.technicianId = query.technicianId;
        }

        const [data, total] = await Promise.all([
            this.prisma.workOrder.findMany({
                where,
                include: {
                    asset: true,
                    technician: true,
                },
                orderBy: { createdAt: 'desc' },
                skip,
                take: limit,
            }),
            this.prisma.workOrder.count({ where }),
        ]);

        return {
            data,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    async findOne(id: string) {
        const workOrder = await this.prisma.workOrder.findUnique({
            where: { id },
            include: {
                asset: true,
                technician: true,
            },
        });

        if (!workOrder) {
            throw new NotFoundException(`Work order with ID ${id} not found`);
        }

        return workOrder;
    }

    async update(id: string, dto: UpdateWorkOrderDto) {
        await this.findOne(id); // Check if exists

        return this.prisma.workOrder.update({
            where: { id },
            data: {
                title: dto.title,
                description: dto.description,
                priority: dto.priority,
                dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
                assetId: dto.assetId,
                technicianId: dto.technicianId,
                images: dto.images,
                cost: dto.cost,
                downtime: dto.downtime,
            },
            include: {
                asset: true,
                technician: true,
            },
        });
    }

    async updateStatus(id: string, dto: UpdateStatusDto) {
        const workOrder = await this.findOne(id);
        const currentStatus = workOrder.status;
        const newStatus = dto.status;

        // Validate status transition
        const allowedTransitions = this.statusTransitions[currentStatus];
        if (!allowedTransitions.includes(newStatus)) {
            throw new BadRequestException(
                `Cannot transition from ${currentStatus} to ${newStatus}. Allowed: ${allowedTransitions.join(', ') || 'none'}`,
            );
        }

        const updateData: Prisma.WorkOrderUpdateInput = {
            status: newStatus,
        };

        // Set completedAt when marked as completed
        if (newStatus === WOStatus.COMPLETED) {
            updateData.completedAt = new Date();
        }

        return this.prisma.workOrder.update({
            where: { id },
            data: updateData,
            include: {
                asset: true,
                technician: true,
            },
        });
    }

    async remove(id: string) {
        await this.findOne(id); // Check if exists
        return this.prisma.workOrder.delete({ where: { id } });
    }

    // Get recent corrective work orders for dashboard
    async getRecent(limit: number = 5) {
        return this.prisma.workOrder.findMany({
            where: {
                pmId: null, // Only corrective (not from PM schedule)
            },
            include: {
                asset: true,
                technician: true,
            },
            orderBy: { createdAt: 'desc' },
            take: limit,
        });
    }
}
