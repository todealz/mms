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
import { PreventiveMaintenanceService } from './preventive-maintenance.service';
import { CreatePMDto, UpdatePMDto, CalendarQueryDto } from './dto/pm.dto';

@ApiTags('📅 Preventive Maintenance')
@Controller('preventive-maintenance')
export class PreventiveMaintenanceController {
    constructor(private readonly pmService: PreventiveMaintenanceService) { }

    @Post()
    @ApiOperation({
        summary: 'Create a new scheduled maintenance task',
        description: `
Set up a recurring preventive maintenance schedule for an asset.

**When to use:** To schedule regular inspections, oil changes, filter replacements, etc.

**Required information:**
- Title (what maintenance to perform)
- Asset (which equipment)
- Frequency (how often: daily, weekly, monthly, quarterly, yearly)
- Next due date (when to start)

**How it works:**
When the due date arrives, use the "Generate" endpoint to automatically create work orders for all due schedules.
        `
    })
    @ApiResponse({ status: 201, description: 'PM schedule created successfully' })
    create(@Body() createDto: CreatePMDto) {
        return this.pmService.create(createDto);
    }

    @Get()
    @ApiOperation({
        summary: 'View all scheduled maintenance tasks',
        description: `
Get a list of all preventive maintenance schedules including:
- Active and inactive schedules
- Related asset information
- Next due dates
        `
    })
    findAll() {
        return this.pmService.findAll();
    }

    @Get('calendar')
    @ApiOperation({
        summary: 'View scheduled maintenance on a calendar',
        description: `
Get scheduled maintenance tasks formatted for calendar display.

**Use this for:**
- Monthly planning views
- Scheduling technician workloads
- Identifying busy maintenance periods

**Optional filters:**
- Start date
- End date
        `
    })
    @ApiQuery({ name: 'startDate', required: false, description: 'Start of date range (YYYY-MM-DD)' })
    @ApiQuery({ name: 'endDate', required: false, description: 'End of date range (YYYY-MM-DD)' })
    getCalendar(@Query() query: CalendarQueryDto) {
        return this.pmService.getCalendarView(query);
    }

    @Post('generate')
    @ApiOperation({
        summary: '⚙️ System: Auto-generate work orders for due maintenance',
        description: `
**🔧 Advanced / Automated Process**

This endpoint checks all preventive maintenance schedules and automatically creates work orders for those that are due.

**How it works:**
1. Finds all active PM schedules where the due date has passed
2. Creates a work order for each due schedule
3. Updates the schedule with the next due date based on frequency

**When to use:**
- Run daily (manually or via cron job) to generate due work orders
- Run after adding new schedules to catch up on any overdue items

**Example usage:**
Schedule a daily job to call this endpoint at midnight.
        `
    })
    @ApiResponse({ status: 201, description: 'Work orders generated for due PM schedules' })
    generateWorkOrders() {
        return this.pmService.generateDueWorkOrders();
    }

    @Get(':id')
    @ApiOperation({
        summary: 'View details of a specific maintenance schedule',
        description: `
Get full details of a preventive maintenance schedule including:
- Schedule configuration
- Associated asset
- Last completed date
- Next due date
        `
    })
    @ApiParam({ name: 'id', description: 'PM Schedule ID (UUID format)' })
    @ApiResponse({ status: 200, description: 'PM schedule found' })
    @ApiResponse({ status: 404, description: 'PM schedule not found' })
    findOne(@Param('id', ParseUUIDPipe) id: string) {
        return this.pmService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({
        summary: 'Update a maintenance schedule',
        description: `
Modify an existing preventive maintenance schedule.

**Common uses:**
- Change the frequency (e.g., monthly to quarterly)
- Update the next due date
- Pause/resume (change active status)
- Edit the title or description
        `
    })
    @ApiParam({ name: 'id', description: 'PM Schedule ID (UUID format)' })
    @ApiResponse({ status: 200, description: 'PM schedule updated successfully' })
    @ApiResponse({ status: 404, description: 'PM schedule not found' })
    update(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateDto: UpdatePMDto,
    ) {
        return this.pmService.update(id, updateDto);
    }

    @Delete(':id')
    @ApiOperation({
        summary: 'Delete a maintenance schedule',
        description: `
Permanently remove a preventive maintenance schedule.

**⚠️ Warning:** This will stop future work orders from being generated for this schedule. This action cannot be undone.

**Alternative:** Consider pausing the schedule (set isActive to false) instead of deleting.
        `
    })
    @ApiParam({ name: 'id', description: 'PM Schedule ID (UUID format)' })
    @ApiResponse({ status: 200, description: 'PM schedule deleted successfully' })
    @ApiResponse({ status: 404, description: 'PM schedule not found' })
    remove(@Param('id', ParseUUIDPipe) id: string) {
        return this.pmService.remove(id);
    }
}
