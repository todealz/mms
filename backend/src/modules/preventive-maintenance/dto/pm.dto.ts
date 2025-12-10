import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsEnum, IsDateString, IsUUID, IsBoolean } from 'class-validator';
import { Frequency } from '@prisma/client';

export class CreatePMDto {
    @ApiProperty({ description: 'PM schedule title' })
    @IsString()
    title: string;

    @ApiPropertyOptional({ description: 'Description' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiProperty({ description: 'Asset ID for this PM schedule' })
    @IsUUID()
    assetId: string;

    @ApiProperty({ enum: Frequency, description: 'Maintenance frequency' })
    @IsEnum(Frequency)
    frequency: Frequency;

    @ApiProperty({ description: 'Next due date' })
    @IsDateString()
    nextDueDate: string;

    @ApiPropertyOptional({ description: 'Is schedule active', default: true })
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
