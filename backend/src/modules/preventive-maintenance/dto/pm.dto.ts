import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsEnum, IsDateString, IsUUID, IsBoolean } from 'class-validator';
import { Frequency } from '@prisma/client';

export class CreatePMDto {
    @ApiProperty({ description: 'PM schedule title', example: 'Weekly Safety Inspection - Conveyor Belt A' })
    @IsString()
    title: string;

    @ApiPropertyOptional({ description: 'Description', example: 'Check emergency stops, guard rails, and belt tension.' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiProperty({ description: 'Asset ID for this PM schedule', example: '123e4567-e89b-12d3-a456-426614174000' })
    @IsUUID()
    assetId: string;

    @ApiProperty({ enum: Frequency, description: 'Maintenance frequency', example: Frequency.WEEKLY })
    @IsEnum(Frequency)
    frequency: Frequency;

    @ApiProperty({ description: 'Next due date', example: '2023-12-25T09:00:00Z' })
    @IsDateString()
    nextDueDate: string;

    @ApiPropertyOptional({ description: 'Is schedule active', default: true, example: true })
    @IsOptional()
    @IsBoolean()
    isActive?: boolean;
}

export class UpdatePMDto {
    @ApiPropertyOptional({ description: 'PM schedule title' })
    @IsOptional()
    @IsString()
    title?: string;

    @ApiPropertyOptional({ description: 'Description' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiPropertyOptional({ enum: Frequency, description: 'Maintenance frequency' })
    @IsOptional()
    @IsEnum(Frequency)
    frequency?: Frequency;

    @ApiPropertyOptional({ description: 'Next due date' })
    @IsOptional()
    @IsDateString()
    nextDueDate?: string;

    @ApiPropertyOptional({ description: 'Is schedule active' })
    @IsOptional()
    @IsBoolean()
    isActive?: boolean;
}

export class CalendarQueryDto {
    @ApiPropertyOptional({ description: 'Start date for calendar view' })
    @IsOptional()
    @IsDateString()
    startDate?: string;

    @ApiPropertyOptional({ description: 'End date for calendar view' })
    @IsOptional()
    @IsDateString()
    endDate?: string;
}
