import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery, ApiResponse } from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';

@ApiTags('📊 Dashboard')
@Controller('dashboard')
export class DashboardController {
    constructor(private readonly dashboardService: DashboardService) { }

    @Get('stats')
    @ApiOperation({
        summary: 'Get overview statistics for the dashboard',
        description: `
Get a summary of key metrics for the maintenance system.

**Returns:**
- Total work orders count
- Pending work orders (New + In Progress)
- Total assets count
- Total technicians count
- Active PM schedules count

**When to use:** Display on the main dashboard home screen.
        `
    })
    @ApiResponse({ status: 200, description: 'Dashboard statistics' })
    getStats() {
        return this.dashboardService.getStats();
    }

    @Get('recent-work-orders')
    @ApiOperation({
        summary: 'Get the most recent work orders',
        description: `
Get a quick list of recently created corrective work orders.

**When to use:** Show on dashboard for quick status overview.

**Default:** Returns last 5 work orders
        `
    })
    @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of work orders to return (default: 5)' })
    @ApiResponse({ status: 200, description: 'List of recent work orders' })
    getRecentWorkOrders(@Query('limit') limit?: number) {
        return this.dashboardService.getRecentWorkOrders(limit || 5);
    }

    @Get('chart-data')
    @ApiOperation({
        summary: 'Get work order trends for bar chart',
        description: `
Get work order counts grouped by month for the last 6 months.

**When to use:** Display a bar chart showing work order trends over time.

**Returns:** Array of { month: "Jan 2024", count: 15 }
        `
    })
    @ApiResponse({ status: 200, description: 'Monthly work order counts' })
    getChartData() {
        return this.dashboardService.getChartData();
    }

    @Get('status-breakdown')
    @ApiOperation({
        summary: 'Get work order status breakdown for pie/doughnut chart',
        description: `
Get counts of work orders grouped by status.

**When to use:** Display a pie or doughnut chart showing distribution of work orders by status.

**Returns:** Array of { status: "NEW", count: 10 }
        `
    })
    @ApiResponse({ status: 200, description: 'Work order counts by status' })
    getStatusBreakdown() {
        return this.dashboardService.getWorkOrdersByStatus();
    }
}
