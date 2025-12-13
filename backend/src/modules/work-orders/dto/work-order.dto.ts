import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsEnum, IsDateString, IsArray, IsUUID } from 'class-validator';
import { Priority, WOStatus } from '@prisma/client';

export class CreateWorkOrderDto {
    @ApiProperty({ description: 'Title of the work order', example: 'Pump #3 making grinding noise' })
    @IsString()
    title: string;

    @ApiPropertyOptional({ description: 'Detailed description', example: 'Observed loud noise during operation. Possible bearing failure.' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiPropertyOptional({ enum: Priority, default: Priority.MEDIUM, example: Priority.HIGH })
    @IsOptional()
    @IsEnum(Priority)
    priority?: Priority;

    @ApiPropertyOptional({ description: 'Due date for completion', example: '2025-12-20T10:00:00Z' })
    @IsOptional()
    @IsDateString()
    dueDate?: string;

    @ApiPropertyOptional({ description: 'Asset ID', example: '123e4567-e89b-12d3-a456-426614174000' })
    @IsOptional()
    @IsUUID()
    assetId?: string;

    @ApiPropertyOptional({ description: 'Assigned technician ID', example: '987fcdeb-51a2-43d7-9012-345678901234' })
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
