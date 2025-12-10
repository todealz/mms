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
import { PreventiveMaintenanceService } from './preventive-maintenance.service';
import { CreatePMDto, UpdatePMDto, CalendarQueryDto } from './dto/pm.dto';

@ApiTags('Preventive Maintenance')
@Controller('preventive-maintenance')
export class PreventiveMaintenanceController {
    constructor(private readonly pmService: PreventiveMaintenanceService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new PM schedule' })
    @ApiResponse({ status: 201, description: 'PM schedule created successfully' })
    create(@Body() createDto: CreatePMDto) {
        return this.pmService.create(createDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all PM schedules' })
    findAll() {
        return this.pmService.findAll();
    }

    @Get('calendar')
    @ApiOperation({ summary: 'Get PM schedules in calendar view format' })
    getCalendar(@Query() query: CalendarQueryDto) {
        return this.pmService.getCalendarView(query);
    }

    @Post('generate')
    @ApiOperation({ summary: 'Generate work orders for due PM schedules' })
    @ApiResponse({ status: 201, description: 'Work orders generated' })
    generateWorkOrders() {
        return this.pmService.generateDueWorkOrders();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a single PM schedule by ID' })
    @ApiResponse({ status: 200, description: 'PM schedule found' })
    @ApiResponse({ status: 404, description: 'PM schedule not found' })
    findOne(@Param('id', ParseUUIDPipe) id: string) {
        return this.pmService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update a PM schedule' })
    @ApiResponse({ status: 200, description: 'PM schedule updated successfully' })
    @ApiResponse({ status: 404, description: 'PM schedule not found' })
    update(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateDto: UpdatePMDto,
    ) {
        return this.pmService.update(id, updateDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a PM schedule' })
    @ApiResponse({ status: 200, description: 'PM schedule deleted successfully' })
    @ApiResponse({ status: 404, description: 'PM schedule not found' })
    remove(@Param('id', ParseUUIDPipe) id: string) {
        return this.pmService.remove(id);
    }
}
