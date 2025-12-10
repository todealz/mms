import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateTechnicianDto, UpdateTechnicianDto, TechnicianQueryDto } from './dto/technician.dto';
import { Prisma, Role } from '@prisma/client';

@Injectable()
export class TechniciansService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreateTechnicianDto) {
        // Check for duplicate email
        const existing = await this.prisma.user.findUnique({
            where: { email: dto.email },
        });

        if (existing) {
            throw new ConflictException(`User with email ${dto.email} already exists`);
        }

        return this.prisma.user.create({
            data: {
                name: dto.name,
                email: dto.email,
                phone: dto.phone,
                specialties: dto.specialties || [],
                availability: dto.availability ?? true,
                role: dto.role || Role.TECHNICIAN,
            },
            include: {
                _count: {
                    select: { workOrders: true },
                },
            },
        });
    }

    async findAll(query: TechnicianQueryDto) {
        const where: Prisma.UserWhereInput = {};

        if (query.search) {
            where.OR = [
                { name: { contains: query.search, mode: 'insensitive' } },
                { email: { contains: query.search, mode: 'insensitive' } },
            ];
        }

        if (query.available !== undefined) {
            where.availability = query.available;
        }

        if (query.specialty) {
            where.specialties = { has: query.specialty };
        }

        return this.prisma.user.findMany({
            where,
            include: {
                _count: {
                    select: { workOrders: true },
                },
            },
            orderBy: { name: 'asc' },
        });
    }

    async findOne(id: string) {
        const technician = await this.prisma.user.findUnique({
            where: { id },
            include: {
                workOrders: {
                    take: 10,
                    orderBy: { createdAt: 'desc' },
                    include: { asset: true },
                },
                _count: {
                    select: { workOrders: true },
                },
            },
        });

        if (!technician) {
            throw new NotFoundException(`Technician with ID ${id} not found`);
        }

        return technician;
    }

    async update(id: string, dto: UpdateTechnicianDto) {
        await this.findOne(id);

        // Check for duplicate email if updating
        if (dto.email) {
            const existing = await this.prisma.user.findFirst({
                where: {
                    email: dto.email,
                    NOT: { id },
                },
            });

            if (existing) {
                throw new ConflictException(`User with email ${dto.email} already exists`);
            }
        }

        return this.prisma.user.update({
            where: { id },
            data: {
                name: dto.name,
                email: dto.email,
                phone: dto.phone,
                specialties: dto.specialties,
                availability: dto.availability,
                role: dto.role,
            },
            include: {
                _count: {
                    select: { workOrders: true },
                },
            },
        });
    }

    async remove(id: string) {
        await this.findOne(id);
        return this.prisma.user.delete({ where: { id } });
    }

    async count() {
        return this.prisma.user.count({
            where: { role: Role.TECHNICIAN },
        });
    }

    async getAvailable() {
        return this.prisma.user.findMany({
            where: {
                role: Role.TECHNICIAN,
                availability: true,
            },
            select: {
                id: true,
                name: true,
                specialties: true,
            },
        });
    }
}
