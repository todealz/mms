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
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { TechniciansService } from './technicians.service';
import { CreateTechnicianDto, UpdateTechnicianDto, TechnicianQueryDto } from './dto/technician.dto';

@ApiTags('Technicians')
@Controller('technicians')
export class TechniciansController {
    constructor(private readonly techniciansService: TechniciansService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new technician' })
    @ApiResponse({ status: 201, description: 'Technician created successfully' })
    @ApiResponse({ status: 409, description: 'Email already exists' })
    create(@Body() createDto: CreateTechnicianDto) {
        return this.techniciansService.create(createDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all technicians with filtering' })
    findAll(@Query() query: TechnicianQueryDto) {
        return this.techniciansService.findAll(query);
    }

    @Get('available')
    @ApiOperation({ summary: 'Get available technicians for assignment' })
    getAvailable() {
        return this.techniciansService.getAvailable();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a single technician by ID' })
    @ApiResponse({ status: 200, description: 'Technician found' })
    @ApiResponse({ status: 404, description: 'Technician not found' })
    findOne(@Param('id', ParseUUIDPipe) id: string) {
        return this.techniciansService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update a technician' })
    @ApiResponse({ status: 200, description: 'Technician updated successfully' })
    @ApiResponse({ status: 404, description: 'Technician not found' })
    update(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateDto: UpdateTechnicianDto,
    ) {
        return this.techniciansService.update(id, updateDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a technician' })
    @ApiResponse({ status: 200, description: 'Technician deleted successfully' })
    @ApiResponse({ status: 404, description: 'Technician not found' })
    remove(@Param('id', ParseUUIDPipe) id: string) {
        return this.techniciansService.remove(id);
    }
}
