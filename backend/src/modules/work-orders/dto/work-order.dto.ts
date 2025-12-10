import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsEnum, IsDateString, IsArray, IsUUID } from 'class-validator';
import { Priority, WOStatus } from '@prisma/client';

export class CreateWorkOrderDto {
    @ApiProperty({ description: 'Title of the work order' })
    @IsString()
    title: string;

    @ApiPropertyOptional({ description: 'Detailed description' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiPropertyOptional({ enum: Priority, default: Priority.MEDIUM })
    @IsOptional()
    @IsEnum(Priority)
    priority?: Priority;

    @ApiPropertyOptional({ description: 'Due date for completion' })
    @IsOptional()
    @IsDateString()
    dueDate?: string;

    @ApiPropertyOptional({ description: 'Asset ID' })
    @IsOptional()
    @IsUUID()
    assetId?: string;

    @ApiPropertyOptional({ description: 'Assigned technician ID' })
    @IsOptional()
    @IsUUID()
    technicianId?: string;

    @ApiPropertyOptional({ description: 'Array of image URLs' })
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    images?: string[];
}

export class UpdateWorkOrderDto {
    @ApiPropertyOptional({ description: 'Title of the work order' })
    @IsOptional()
    @IsString()
    title?: string;

    @ApiPropertyOptional({ description: 'Detailed description' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiPropertyOptional({ enum: Priority })
    @IsOptional()
    @IsEnum(Priority)
    priority?: Priority;

    @ApiPropertyOptional({ description: 'Due date for completion' })
    @IsOptional()
    @IsDateString()
    dueDate?: string;

    @ApiPropertyOptional({ description: 'Asset ID' })
    @IsOptional()
    @IsUUID()
    assetId?: string;

    @ApiPropertyOptional({ description: 'Assigned technician ID' })
    @IsOptional()
    @IsUUID()
    technicianId?: string;

    @ApiPropertyOptional({ description: 'Array of image URLs' })
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    images?: string[];

    @ApiPropertyOptional({ description: 'Maintenance cost' })
    @IsOptional()
    cost?: number;

    @ApiPropertyOptional({ description: 'Downtime in minutes' })
    @IsOptional()
    downtime?: number;
}

export class UpdateStatusDto {
    @ApiProperty({ enum: WOStatus, description: 'New status' })
    @IsEnum(WOStatus)
    status: WOStatus;
}

export class WorkOrderQueryDto {
    @ApiPropertyOptional({ description: 'Search term' })
    @IsOptional()
    @IsString()
    search?: string;

    @ApiPropertyOptional({ enum: WOStatus })
    @IsOptional()
    @IsEnum(WOStatus)
    status?: WOStatus;

    @ApiPropertyOptional({ enum: Priority })
    @IsOptional()
    @IsEnum(Priority)
    priority?: Priority;

    @ApiPropertyOptional({ description: 'Filter by asset ID' })
    @IsOptional()
    @IsUUID()
    assetId?: string;

    @ApiPropertyOptional({ description: 'Filter by technician ID' })
    @IsOptional()
    @IsUUID()
    technicianId?: string;

    @ApiPropertyOptional({ description: 'Page number', default: 1 })
    @IsOptional()
    page?: number;

    @ApiPropertyOptional({ description: 'Items per page', default: 10 })
    @IsOptional()
    limit?: number;
}
