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
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { WorkOrdersService } from './work-orders.service';
import {
    CreateWorkOrderDto,
    UpdateWorkOrderDto,
    UpdateStatusDto,
    WorkOrderQueryDto,
} from './dto/work-order.dto';

@ApiTags('Work Orders')
@Controller('work-orders')
export class WorkOrdersController {
    constructor(private readonly workOrdersService: WorkOrdersService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new work order' })
    @ApiResponse({ status: 201, description: 'Work order created successfully' })
    create(@Body() createDto: CreateWorkOrderDto) {
        return this.workOrdersService.create(createDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all work orders with filtering and pagination' })
    @ApiQuery({ name: 'search', required: false })
    @ApiQuery({ name: 'status', required: false, enum: ['NEW', 'IN_PROGRESS', 'COMPLETED', 'VERIFIED'] })
    @ApiQuery({ name: 'priority', required: false, enum: ['HIGH', 'MEDIUM', 'LOW'] })
    @ApiQuery({ name: 'page', required: false, type: Number })
    @ApiQuery({ name: 'limit', required: false, type: Number })
    findAll(@Query() query: WorkOrderQueryDto) {
        return this.workOrdersService.findAll(query);
    }

    @Get('recent')
    @ApiOperation({ summary: 'Get recent corrective work orders' })
    getRecent(@Query('limit') limit?: number) {
        return this.workOrdersService.getRecent(limit);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a single work order by ID' })
    @ApiResponse({ status: 200, description: 'Work order found' })
    @ApiResponse({ status: 404, description: 'Work order not found' })
    findOne(@Param('id', ParseUUIDPipe) id: string) {
        return this.workOrdersService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update a work order' })
    @ApiResponse({ status: 200, description: 'Work order updated successfully' })
    @ApiResponse({ status: 404, description: 'Work order not found' })
    update(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateDto: UpdateWorkOrderDto,
    ) {
        return this.workOrdersService.update(id, updateDto);
    }

    @Patch(':id/status')
    @ApiOperation({ summary: 'Update work order status with flow validation' })
    @ApiResponse({ status: 200, description: 'Status updated successfully' })
    @ApiResponse({ status: 400, description: 'Invalid status transition' })
    @ApiResponse({ status: 404, description: 'Work order not found' })
    updateStatus(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() statusDto: UpdateStatusDto,
    ) {
        return this.workOrdersService.updateStatus(id, statusDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a work order' })
    @ApiResponse({ status: 200, description: 'Work order deleted successfully' })
    @ApiResponse({ status: 404, description: 'Work order not found' })
    remove(@Param('id', ParseUUIDPipe) id: string) {
        return this.workOrdersService.remove(id);
    }
}
