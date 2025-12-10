import { Controller, Get, Query, Res } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import type { Response } from 'express';
import { ReportsService } from './reports.service';
import { format } from 'date-fns';

@ApiTags('Reports')
@Controller('reports')
export class ReportsController {
    constructor(private readonly reportsService: ReportsService) { }

    @Get('work-orders')
    @ApiOperation({ summary: 'Get work orders report (JSON, CSV, or PDF)' })
    @ApiQuery({ name: 'format', required: false, enum: ['json', 'csv', 'pdf'] })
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
    @ApiOperation({ summary: 'Get maintenance cost per asset report' })
    getMaintenanceCostReport() {
        return this.reportsService.getMaintenanceCostReport();
    }

    @Get('downtime')
    @ApiOperation({ summary: 'Get downtime report' })
    getDowntimeReport() {
        return this.reportsService.getDowntimeReport();
    }
}
