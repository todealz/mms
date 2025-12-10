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
import { ApiTags, ApiOperation, ApiResponse, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { v4 as uuidv4 } from 'uuid';
import { AssetsService } from './assets.service';
import { CreateAssetDto, UpdateAssetDto, AssetQueryDto } from './dto/asset.dto';

@ApiTags('Assets')
@Controller('assets')
export class AssetsController {
    constructor(private readonly assetsService: AssetsService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new asset' })
    @ApiResponse({ status: 201, description: 'Asset created successfully' })
    @ApiResponse({ status: 409, description: 'Serial number already exists' })
    create(@Body() createDto: CreateAssetDto) {
        return this.assetsService.create(createDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all assets with filtering' })
    findAll(@Query() query: AssetQueryDto) {
        return this.assetsService.findAll(query);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a single asset by ID' })
    @ApiResponse({ status: 200, description: 'Asset found' })
    @ApiResponse({ status: 404, description: 'Asset not found' })
    findOne(@Param('id', ParseUUIDPipe) id: string) {
        return this.assetsService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update an asset' })
    @ApiResponse({ status: 200, description: 'Asset updated successfully' })
    @ApiResponse({ status: 404, description: 'Asset not found' })
    update(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateDto: UpdateAssetDto,
    ) {
        return this.assetsService.update(id, updateDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete an asset' })
    @ApiResponse({ status: 200, description: 'Asset deleted successfully' })
    @ApiResponse({ status: 404, description: 'Asset not found' })
    remove(@Param('id', ParseUUIDPipe) id: string) {
        return this.assetsService.remove(id);
    }

    @Post(':id/upload')
    @ApiOperation({ summary: 'Upload an attachment for an asset' })
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                file: {
                    type: 'string',
                    format: 'binary',
                },
            },
        },
    })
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
    @ApiOperation({ summary: 'Delete an attachment' })
    removeAttachment(@Param('attachmentId', ParseUUIDPipe) attachmentId: string) {
        return this.assetsService.removeAttachment(attachmentId);
    }
}
