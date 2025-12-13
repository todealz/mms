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
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { TechniciansService } from './technicians.service';
import { CreateTechnicianDto, UpdateTechnicianDto, TechnicianQueryDto } from './dto/technician.dto';

@ApiTags('👷 Technicians')
@Controller('technicians')
export class TechniciansController {
    constructor(private readonly techniciansService: TechniciansService) { }

    @Post()
    @ApiOperation({
        summary: 'Add a new technician to the system',
        description: `
Create a new maintenance technician profile.

**When to use:** When hiring a new technician or adding existing staff to the system.

**Required information:**
- Name and email (must be unique)
- Optionally: phone number, specialties, and availability status
        `
    })
    @ApiResponse({ status: 201, description: 'Technician created successfully' })
    @ApiResponse({ status: 409, description: 'A technician with this email already exists' })
    create(@Body() createDto: CreateTechnicianDto) {
        return this.techniciansService.create(createDto);
    }

    @Get()
    @ApiOperation({
        summary: 'View all technicians',
        description: `
Get a list of all technicians in the system.

**Filtering options:**
- Search by name or email
- Filter by availability status
- Filter by specialty
        `
    })
    @ApiQuery({ name: 'search', required: false, description: 'Search by name or email' })
    @ApiQuery({ name: 'availability', required: false, type: Boolean, description: 'Filter by availability' })
    @ApiQuery({ name: 'specialty', required: false, description: 'Filter by specialty' })
    findAll(@Query() query: TechnicianQueryDto) {
        return this.techniciansService.findAll(query);
    }

    @Get('available')
    @ApiOperation({
        summary: 'Get technicians available for assignment',
        description: `
Get a list of technicians who are currently available to be assigned to work orders.

**When to use:** When creating or updating a work order and need to assign a technician.
        `
    })
    @ApiResponse({ status: 200, description: 'List of available technicians' })
    getAvailable() {
        return this.techniciansService.getAvailable();
    }

    @Get(':id')
    @ApiOperation({
        summary: 'View a specific technician\'s profile',
        description: `
Get detailed information about a single technician including their work order history.
        `
    })
    @ApiParam({ name: 'id', description: 'Technician ID (UUID format)' })
    @ApiResponse({ status: 200, description: 'Technician found' })
    @ApiResponse({ status: 404, description: 'Technician not found' })
    findOne(@Param('id', ParseUUIDPipe) id: string) {
        return this.techniciansService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({
        summary: 'Update a technician\'s information',
        description: `
Modify an existing technician's profile.

**Common uses:**
- Update contact information
- Change availability status
- Add or remove specialties
        `
    })
    @ApiParam({ name: 'id', description: 'Technician ID (UUID format)' })
    @ApiResponse({ status: 200, description: 'Technician updated successfully' })
    @ApiResponse({ status: 404, description: 'Technician not found' })
    update(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateDto: UpdateTechnicianDto,
    ) {
        return this.techniciansService.update(id, updateDto);
    }

    @Delete(':id')
    @ApiOperation({
        summary: 'Remove a technician from the system',
        description: `
Permanently delete a technician's profile.

**⚠️ Warning:** This action cannot be undone. Consider updating availability instead.
        `
    })
    @ApiParam({ name: 'id', description: 'Technician ID (UUID format)' })
    @ApiResponse({ status: 200, description: 'Technician deleted successfully' })
    @ApiResponse({ status: 404, description: 'Technician not found' })
    remove(@Param('id', ParseUUIDPipe) id: string) {
        return this.techniciansService.remove(id);
    }
}
