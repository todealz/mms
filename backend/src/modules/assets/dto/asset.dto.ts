import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsEnum, IsDateString } from 'class-validator';
import { AssetStatus } from '@prisma/client';

export class CreateAssetDto {
    @ApiProperty({ description: 'Asset name' })
    @IsString()
    name: string;

    @ApiProperty({ description: 'Asset location' })
    @IsString()
    location: string;

    @ApiProperty({ description: 'Serial number (unique)' })
    @IsString()
    serialNumber: string;

    @ApiPropertyOptional({ description: 'Purchase date' })
    @IsOptional()
    @IsDateString()
    purchaseDate?: string;

    @ApiPropertyOptional({ description: 'Supplier name' })
    @IsOptional()
    @IsString()
    supplier?: string;

    @ApiPropertyOptional({ enum: AssetStatus, default: AssetStatus.OPERATIONAL })
    @IsOptional()
    @IsEnum(AssetStatus)
    status?: AssetStatus;

    @ApiPropertyOptional({ description: 'Image URL' })
    @IsOptional()
    @IsString()
    imageUrl?: string;
}

export class UpdateAssetDto {
    @ApiPropertyOptional({ description: 'Asset name' })
    @IsOptional()
    @IsString()
    name?: string;

    @ApiPropertyOptional({ description: 'Asset location' })
    @IsOptional()
    @IsString()
    location?: string;

    @ApiPropertyOptional({ description: 'Serial number (unique)' })
    @IsOptional()
    @IsString()
    serialNumber?: string;

    @ApiPropertyOptional({ description: 'Purchase date' })
    @IsOptional()
    @IsDateString()
    purchaseDate?: string;

    @ApiPropertyOptional({ description: 'Supplier name' })
    @IsOptional()
    @IsString()
    supplier?: string;

    @ApiPropertyOptional({ enum: AssetStatus })
    @IsOptional()
    @IsEnum(AssetStatus)
    status?: AssetStatus;

    @ApiPropertyOptional({ description: 'Image URL' })
    @IsOptional()
    @IsString()
    imageUrl?: string;
}

export class AssetQueryDto {
    @ApiPropertyOptional({ description: 'Search term' })
    @IsOptional()
    @IsString()
    search?: string;

    @ApiPropertyOptional({ enum: AssetStatus })
    @IsOptional()
    @IsEnum(AssetStatus)
    status?: AssetStatus;

    @ApiPropertyOptional({ description: 'Filter by location' })
    @IsOptional()
    @IsString()
    location?: string;
}
