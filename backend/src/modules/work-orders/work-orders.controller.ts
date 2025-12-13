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
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiParam } from '@nestjs/swagger';
import { WorkOrdersService } from './work-orders.service';
import {
    CreateWorkOrderDto,
    UpdateWorkOrderDto,
    UpdateStatusDto,
    WorkOrderQueryDto,
} from './dto/work-order.dto';

@ApiTags('📋 Work Orders')
@Controller('work-orders')
export class WorkOrdersController {
    constructor(private readonly workOrdersService: WorkOrdersService) { }

    @Post()
    @ApiOperation({
        summary: 'Create a new work order (maintenance request)',
        description: `
Create a corrective maintenance work order for an asset.

**When to use:** When equipment breaks down or needs repair.

**Required information:**
- Title (brief description of the problem)
- Priority (High, Medium, or Low)

**Optional:**
- Detailed description
- Asset to be repaired
- Due date
- Assigned technician
        `
    })
    @ApiResponse({ status: 201, description: 'Work order created successfully' })
    create(@Body() createDto: CreateWorkOrderDto) {
        return this.workOrdersService.create(createDto);
    }

    @Get()
    @ApiOperation({
        summary: 'View all work orders',
        description: `
Get a list of all work orders with filtering and pagination.

**Filtering options:**
- Search by title or description
- Filter by status (New, In Progress, Completed, Verified)
- Filter by priority (High, Medium, Low)
- Filter by asset or technician

**Pagination:**
- Use \`page\` and \`limit\` parameters for large lists
        `
    })
    @ApiQuery({ name: 'search', required: false, description: 'Search by title or description' })
    @ApiQuery({ name: 'status', required: false, enum: ['NEW', 'IN_PROGRESS', 'COMPLETED', 'VERIFIED'], description: 'Filter by work order status' })
    @ApiQuery({ name: 'priority', required: false, enum: ['HIGH', 'MEDIUM', 'LOW'], description: 'Filter by priority level' })
    @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number (default: 1)' })
    @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Items per page (default: 10)' })
    findAll(@Query() query: WorkOrderQueryDto) {
        return this.workOrdersService.findAll(query);
    }

    @Get('recent')
    @ApiOperation({
        summary: 'Get the most recent work orders',
        description: `
Quick view of recently created corrective work orders.

**When to use:** For dashboard displays or quick status checks.
        `
    })
    @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of work orders to return (default: 5)' })
    getRecent(@Query('limit') limit?: number) {
        return this.workOrdersService.getRecent(limit);
    }

    @Get(':id')
    @ApiOperation({
        summary: 'View details of a specific work order',
        description: `
Get full details of a work order including:
- Problem description
- Assigned technician
- Related asset
- Status history
- Cost and downtime (if completed)
        `
    })
    @ApiParam({ name: 'id', description: 'Work Order ID (UUID format)' })
    @ApiResponse({ status: 200, description: 'Work order found' })
    @ApiResponse({ status: 404, description: 'Work order not found' })
    findOne(@Param('id', ParseUUIDPipe) id: string) {
        return this.workOrdersService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({
        summary: 'Update a work order\'s details',
        description: `
Modify an existing work order.

**Common uses:**
- Assign or change the technician
- Update the description or priority
- Add cost and downtime after completion
- Change the due date
        `
    })
    @ApiParam({ name: 'id', description: 'Work Order ID (UUID format)' })
    @ApiResponse({ status: 200, description: 'Work order updated successfully' })
    @ApiResponse({ status: 404, description: 'Work order not found' })
    update(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateDto: UpdateWorkOrderDto,
    ) {
        return this.workOrdersService.update(id, updateDto);
    }

    @Patch(':id/status')
    @ApiOperation({
        summary: '⚙️ Advanced: Update work order status',
        description: `
Change the status of a work order following the defined workflow.

**Status Flow:**
\`NEW\` → \`IN_PROGRESS\` → \`COMPLETED\` → \`VERIFIED\`

**Rules:**
- Can only move forward in the workflow
- Cannot skip steps (e.g., NEW cannot go directly to COMPLETED)
- VERIFIED is the final status

**When to use:**
- Technician starts work: NEW → IN_PROGRESS
- Work is done: IN_PROGRESS → COMPLETED
- Supervisor approves: COMPLETED → VERIFIED
        `
    })
    @ApiParam({ name: 'id', description: 'Work Order ID (UUID format)' })
    @ApiResponse({ status: 200, description: 'Status updated successfully' })
    @ApiResponse({ status: 400, description: 'Invalid status transition (workflow violated)' })
    @ApiResponse({ status: 404, description: 'Work order not found' })
    updateStatus(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() statusDto: UpdateStatusDto,
    ) {
        return this.workOrdersService.updateStatus(id, statusDto);
    }

    @Delete(':id')
    @ApiOperation({
        summary: 'Delete a work order',
        description: `
Permanently remove a work order from the system.

**⚠️ Warning:** This action cannot be undone. Consider archiving instead if available.
        `
    })
    @ApiParam({ name: 'id', description: 'Work Order ID (UUID format)' })
    @ApiResponse({ status: 200, description: 'Work order deleted successfully' })
    @ApiResponse({ status: 404, description: 'Work order not found' })
    remove(@Param('id', ParseUUIDPipe) id: string) {
        return this.workOrdersService.remove(id);
    }
}
