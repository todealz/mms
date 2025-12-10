import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsEmail, IsArray, IsBoolean, IsEnum } from 'class-validator';
import { Role } from '@prisma/client';

export class CreateTechnicianDto {
    @ApiProperty({ description: 'Technician name' })
    @IsString()
    name: string;

    @ApiProperty({ description: 'Email address' })
    @IsEmail()
    email: string;

    @ApiPropertyOptional({ description: 'Phone number' })
    @IsOptional()
    @IsString()
    phone?: string;

    @ApiPropertyOptional({ description: 'List of specialties' })
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    specialties?: string[];

    @ApiPropertyOptional({ description: 'Availability status', default: true })
    @IsOptional()
    @IsBoolean()
    availability?: boolean;

    @ApiPropertyOptional({ enum: Role, default: Role.TECHNICIAN })
    @IsOptional()
    @IsEnum(Role)
    role?: Role;
}

export class UpdateTechnicianDto {
    @ApiPropertyOptional({ description: 'Technician name' })
    @IsOptional()
    @IsString()
    name?: string;

    @ApiPropertyOptional({ description: 'Email address' })
    @IsOptional()
    @IsEmail()
    email?: string;

    @ApiPropertyOptional({ description: 'Phone number' })
    @IsOptional()
    @IsString()
    phone?: string;

    @ApiPropertyOptional({ description: 'List of specialties' })
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    specialties?: string[];

    @ApiPropertyOptional({ description: 'Availability status' })
    @IsOptional()
    @IsBoolean()
    availability?: boolean;

    @ApiPropertyOptional({ enum: Role })
    @IsOptional()
    @IsEnum(Role)
    role?: Role;
}

export class TechnicianQueryDto {
    @ApiPropertyOptional({ description: 'Search by name or email' })
    @IsOptional()
    @IsString()
    search?: string;

    @ApiPropertyOptional({ description: 'Filter by availability' })
    @IsOptional()
    @IsBoolean()
    available?: boolean;

    @ApiPropertyOptional({ description: 'Filter by specialty' })
    @IsOptional()
    @IsString()
    specialty?: string;
}
