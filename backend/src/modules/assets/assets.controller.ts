import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    Query,
    ParseUUIDPipe,
    UseInterceptors,
    UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiResponse, ApiConsumes, ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { v4 as uuidv4 } from 'uuid';
import { AssetsService } from './assets.service';
import { CreateAssetDto, UpdateAssetDto, AssetQueryDto } from './dto/asset.dto';

@ApiTags('🏭 Assets')
@Controller('assets')
export class AssetsController {
    constructor(private readonly assetsService: AssetsService) { }

    @Post()
    @ApiOperation({
        summary: 'Add a new asset (equipment/machinery) to the inventory',
        description: `
Register a new piece of equipment or machinery in the system.

**When to use:** When you acquire new equipment or want to start tracking an existing piece of equipment.

**Required information:**
- Name and location
- Unique serial number
- Optionally: purchase date, supplier, and initial status
        `
    })
    @ApiResponse({ status: 201, description: 'Asset created successfully' })
    @ApiResponse({ status: 409, description: 'An asset with this serial number already exists' })
    create(@Body() createDto: CreateAssetDto) {
        return this.assetsService.create(createDto);
    }

    @Get()
    @ApiOperation({
        summary: 'View all assets in the inventory',
        description: `
Get a list of all equipment and machinery in the system.

**Filtering options:**
- Search by name, serial number, or location
- Filter by status (Operational, Under Maintenance, Out of Service)
        `
    })
    @ApiQuery({ name: 'search', required: false, description: 'Search by name, serial number, or location' })
    @ApiQuery({ name: 'status', required: false, enum: ['OPERATIONAL', 'UNDER_MAINTENANCE', 'OUT_OF_SERVICE'], description: 'Filter by equipment status' })
    findAll(@Query() query: AssetQueryDto) {
        return this.assetsService.findAll(query);
    }

    @Get(':id')
    @ApiOperation({
        summary: 'View details of a specific asset',
        description: `
Get detailed information about a single asset including:
- Basic information (name, location, serial number)
- Maintenance history (work orders)
- Attached documents
        `
    })
    @ApiParam({ name: 'id', description: 'Asset ID (UUID format)' })
    @ApiResponse({ status: 200, description: 'Asset found' })
    @ApiResponse({ status: 404, description: 'Asset not found' })
    findOne(@Param('id', ParseUUIDPipe) id: string) {
        return this.assetsService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({
        summary: 'Update an asset\'s information',
        description: `
Modify an existing asset's details.

**Common uses:**
- Update location after equipment is moved
- Change status (e.g., mark as Under Maintenance)
- Update supplier or other details
        `
    })
    @ApiParam({ name: 'id', description: 'Asset ID (UUID format)' })
    @ApiResponse({ status: 200, description: 'Asset updated successfully' })
    @ApiResponse({ status: 404, description: 'Asset not found' })
    update(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateDto: UpdateAssetDto,
    ) {
        return this.assetsService.update(id, updateDto);
    }

    @Delete(':id')
    @ApiOperation({
        summary: 'Remove an asset from the inventory',
        description: `
Permanently delete an asset from the system.

**⚠️ Warning:** This will also delete all attached documents and maintenance history for this asset. This action cannot be undone.
        `
    })
    @ApiParam({ name: 'id', description: 'Asset ID (UUID format)' })
    @ApiResponse({ status: 200, description: 'Asset deleted successfully' })
    @ApiResponse({ status: 404, description: 'Asset not found' })
    remove(@Param('id', ParseUUIDPipe) id: string) {
        return this.assetsService.remove(id);
    }

    @Post(':id/upload')
    @ApiOperation({
        summary: 'Upload a document or image for an asset',
        description: `
Attach a file (document, image, manual, etc.) to an asset.

**Supported formats:** Images, PDFs, documents
**Maximum file size:** 10MB

**When to use:** Upload manuals, photos, maintenance records, or any relevant documentation.
        `
    })
    @ApiParam({ name: 'id', description: 'Asset ID (UUID format)' })
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                file: {
                    type: 'string',
                    format: 'binary',
                    description: 'The file to upload (max 10MB)',
                },
            },
        },
    })
    @ApiResponse({ status: 201, description: 'File uploaded successfully' })
    @ApiResponse({ status: 404, description: 'Asset not found' })
    @UseInterceptors(
        FileInterceptor('file', {
            storage: diskStorage({
                destination: './uploads',
                filename: (req, file, callback) => {
                    const uniqueName = `${uuidv4()}${extname(file.originalname)}`;
                    callback(null, uniqueName);
                },
            }),
            limits: {
                fileSize: 10 * 1024 * 1024, // 10MB limit
            },
        }),
    )
    async uploadFile(
        @Param('id', ParseUUIDPipe) id: string,
        @UploadedFile() file: Express.Multer.File,
    ) {
        return this.assetsService.addAttachment(id, {
            filename: file.originalname,
            url: `/uploads/${file.filename}`,
            fileType: file.mimetype,
            fileSize: file.size,
        });
    }

    @Delete('attachments/:attachmentId')
    @ApiOperation({
        summary: 'Delete an attached document from an asset',
        description: `
Remove a file attachment from an asset.

**⚠️ Warning:** This permanently deletes the file and cannot be undone.
        `
    })
    @ApiParam({ name: 'attachmentId', description: 'Attachment ID (UUID format)' })
    @ApiResponse({ status: 200, description: 'Attachment deleted successfully' })
    @ApiResponse({ status: 404, description: 'Attachment not found' })
    removeAttachment(@Param('attachmentId', ParseUUIDPipe) attachmentId: string) {
        return this.assetsService.removeAttachment(attachmentId);
    }
}
