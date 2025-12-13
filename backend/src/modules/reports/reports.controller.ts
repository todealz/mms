import { Controller, Get, Query, Res } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery, ApiResponse } from '@nestjs/swagger';
import type { Response } from 'express';
import { ReportsService } from './reports.service';
import { format } from 'date-fns';

@ApiTags('Monitoring & Reports')
@Controller('reports')
export class ReportsController {
    constructor(private readonly reportsService: ReportsService) { }

    @Get('work-orders')
    @ApiOperation({
        summary: 'Export report (PDF/CSV/JSON)',
        description: `
Generate a complete report of all work orders.

**Export formats:**
- **JSON** (default) - For further processing or API integration
- **CSV** - Download as spreadsheet-compatible file
- **PDF** - Download as formatted PDF document

**When to use:**
- Monthly/weekly reporting to management
- Exporting data for external analysis
- Creating backup records
        `
    })
    @ApiQuery({
        name: 'format',
        required: false,
        enum: ['json', 'csv', 'pdf'],
        description: 'Export format (default: json)'
    })
    @ApiResponse({ status: 200, description: 'Work orders report in requested format' })
    async getWorkOrdersReport(
        @Query('format') formatType: 'json' | 'csv' | 'pdf' = 'json',
        @Res({ passthrough: true }) res: Response,
    ) {
        if (formatType === 'pdf') {
            return this.reportsService.generateWorkOrdersPDF(res);
        }

        const data = await this.reportsService.getWorkOrdersReport();

        if (formatType === 'csv') {
            const csv = this.reportsService.generateWorkOrdersCSV(data);
            res.setHeader('Content-Type', 'text/csv');
            res.setHeader(
                'Content-Disposition',
                `attachment; filename=work-orders-${format(new Date(), 'yyyy-MM-dd')}.csv`,
            );
            return csv;
        }

        return data;
    }

    @Get('maintenance-cost')
    @ApiOperation({
        summary: 'See money spent on maintenance',
        description: `
Get a breakdown of maintenance costs grouped by asset.

**Returns:**
- Asset name and ID
- Total maintenance cost
- Number of completed work orders

**When to use:**
- Identifying high-cost equipment
- Budget planning and analysis
- Tracking maintenance expenses
        `
    })
    @ApiResponse({ status: 200, description: 'Maintenance cost per asset' })
    getMaintenanceCostReport() {
        return this.reportsService.getMaintenanceCostReport();
    }

    @Get('downtime')
    @ApiOperation({
        summary: 'See equipment downtime',
        description: `
Get a summary of equipment downtime across the system.

**Returns:**
- Total downtime in minutes
- Downtime by asset
- Downtime trends

**When to use:**
- Analyzing equipment reliability
- Identifying problem areas
- Planning improvements
        `
    })
    @ApiResponse({ status: 200, description: 'Downtime summary report' })
    getDowntimeReport() {
        return this.reportsService.getDowntimeReport();
    }
}
