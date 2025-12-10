import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';

@ApiTags('Dashboard')
@Controller('dashboard')
export class DashboardController {
    constructor(private readonly dashboardService: DashboardService) { }

    @Get('stats')
    @ApiOperation({ summary: 'Get dashboard overview statistics' })
    getStats() {
        return this.dashboardService.getStats();
    }

    @Get('recent-work-orders')
    @ApiOperation({ summary: 'Get last 5 corrective work orders' })
    getRecentWorkOrders(@Query('limit') limit?: number) {
        return this.dashboardService.getRecentWorkOrders(limit || 5);
    }

    @Get('chart-data')
    @ApiOperation({ summary: 'Get work orders by month for chart' })
    getChartData() {
        return this.dashboardService.getChartData();
    }

    @Get('status-breakdown')
    @ApiOperation({ summary: 'Get work orders count by status' })
    getStatusBreakdown() {
        return this.dashboardService.getWorkOrdersByStatus();
    }
}
