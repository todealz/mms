import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateAssetDto, UpdateAssetDto, AssetQueryDto } from './dto/asset.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class AssetsService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreateAssetDto) {
        // Check for duplicate serial number
        const existing = await this.prisma.asset.findUnique({
            where: { serialNumber: dto.serialNumber },
        });

        if (existing) {
            throw new ConflictException(`Asset with serial number ${dto.serialNumber} already exists`);
        }

        return this.prisma.asset.create({
            data: {
                name: dto.name,
                location: dto.location,
                serialNumber: dto.serialNumber,
                purchaseDate: dto.purchaseDate ? new Date(dto.purchaseDate) : null,
                supplier: dto.supplier,
                status: dto.status,
                imageUrl: dto.imageUrl,
            },
            include: {
                attachments: true,
                _count: {
                    select: { workOrders: true, pmSchedules: true },
                },
            },
        });
    }

    async findAll(query: AssetQueryDto) {
        const where: Prisma.AssetWhereInput = {};

        if (query.search) {
            where.OR = [
                { name: { contains: query.search, mode: 'insensitive' } },
                { serialNumber: { contains: query.search, mode: 'insensitive' } },
                { location: { contains: query.search, mode: 'insensitive' } },
            ];
        }

        if (query.status) {
            where.status = query.status;
        }

        if (query.location) {
            where.location = { contains: query.location, mode: 'insensitive' };
        }

        return this.prisma.asset.findMany({
            where,
            include: {
                attachments: true,
                _count: {
                    select: { workOrders: true, pmSchedules: true },
                },
            },
            orderBy: { name: 'asc' },
        });
    }

    async findOne(id: string) {
        const asset = await this.prisma.asset.findUnique({
            where: { id },
            include: {
                attachments: true,
                workOrders: {
                    take: 10,
                    orderBy: { createdAt: 'desc' },
                    include: { technician: true },
                },
                pmSchedules: true,
                _count: {
                    select: { workOrders: true, pmSchedules: true },
                },
            },
        });

        if (!asset) {
            throw new NotFoundException(`Asset with ID ${id} not found`);
        }

        return asset;
    }

    async update(id: string, dto: UpdateAssetDto) {
        await this.findOne(id);

        // Check for duplicate serial number if updating
        if (dto.serialNumber) {
            const existing = await this.prisma.asset.findFirst({
                where: {
                    serialNumber: dto.serialNumber,
                    NOT: { id },
                },
            });

            if (existing) {
                throw new ConflictException(`Asset with serial number ${dto.serialNumber} already exists`);
            }
        }

        return this.prisma.asset.update({
            where: { id },
            data: {
                name: dto.name,
                location: dto.location,
                serialNumber: dto.serialNumber,
                purchaseDate: dto.purchaseDate ? new Date(dto.purchaseDate) : undefined,
                supplier: dto.supplier,
                status: dto.status,
                imageUrl: dto.imageUrl,
            },
            include: {
                attachments: true,
                _count: {
                    select: { workOrders: true, pmSchedules: true },
                },
            },
        });
    }

    async remove(id: string) {
        await this.findOne(id);
        return this.prisma.asset.delete({ where: { id } });
    }

    async addAttachment(assetId: string, file: { filename: string; url: string; fileType?: string; fileSize?: number }) {
        await this.findOne(assetId);

        return this.prisma.attachment.create({
            data: {
                filename: file.filename,
                url: file.url,
                fileType: file.fileType,
                fileSize: file.fileSize,
                assetId,
            },
        });
    }

    async removeAttachment(attachmentId: string) {
        return this.prisma.attachment.delete({
            where: { id: attachmentId },
        });
    }

    async count() {
        return this.prisma.asset.count();
    }
}
