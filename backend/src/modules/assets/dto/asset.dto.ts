import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsEnum, IsDateString } from 'class-validator';
import { AssetStatus } from '@prisma/client';

export class CreateAssetDto {
    @ApiProperty({ description: 'Asset name', example: 'Centrifugal Pump #3' })
    @IsString()
    name: string;

    @ApiProperty({ description: 'Asset location', example: 'Building B, Floor 2, Room 204' })
    @IsString()
    location: string;

    @ApiProperty({ description: 'Serial number (unique)', example: 'CP-2023-X89' })
    @IsString()
    serialNumber: string;

    @ApiPropertyOptional({ description: 'Purchase date', example: '2023-05-15' })
    @IsOptional()
    @IsDateString()
    purchaseDate?: string;

    @ApiPropertyOptional({ description: 'Supplier name', example: 'Industrial Machinery Corp' })
    @IsOptional()
    @IsString()
    supplier?: string;

    @ApiPropertyOptional({ enum: AssetStatus, default: AssetStatus.OPERATIONAL, example: AssetStatus.OPERATIONAL })
    @IsOptional()
    @IsEnum(AssetStatus)
    status?: AssetStatus;

    @ApiPropertyOptional({ description: 'Image URL', example: 'https://example.com/assets/pump3.jpg' })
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
