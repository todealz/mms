import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import type { Response } from 'express';
import * as PDFDocument from 'pdfkit';
import { stringify } from 'csv-stringify/sync';
import { format } from 'date-fns';

@Injectable()
export class ReportsService {
    constructor(private prisma: PrismaService) { }

    // Work Orders Report
    async getWorkOrdersReport(format: 'json' | 'csv' | 'pdf' = 'json') {
        const workOrders = await this.prisma.workOrder.findMany({
            include: {
                asset: { select: { name: true } },
                technician: { select: { name: true } },
            },
            orderBy: { createdAt: 'desc' },
        });

        return workOrders.map((wo) => ({
            id: wo.id,
            title: wo.title,
            status: wo.status,
            priority: wo.priority,
            asset: wo.asset?.name || 'N/A',
            technician: wo.technician?.name || 'Unassigned',
            createdAt: wo.createdAt,
            completedAt: wo.completedAt,
            cost: wo.cost || 0,
            downtime: wo.downtime || 0,
        }));
    }

    // Generate CSV for work orders
    generateWorkOrdersCSV(data: any[]): string {
        return stringify(data, {
            header: true,
            columns: [
                { key: 'id', header: 'ID' },
                { key: 'title', header: 'Title' },
                { key: 'status', header: 'Status' },
                { key: 'priority', header: 'Priority' },
                { key: 'asset', header: 'Asset' },
                { key: 'technician', header: 'Technician' },
                { key: 'createdAt', header: 'Created At' },
                { key: 'completedAt', header: 'Completed At' },
                { key: 'cost', header: 'Cost' },
                { key: 'downtime', header: 'Downtime (min)' },
            ],
        });
    }

    // Generate PDF for work orders
    async generateWorkOrdersPDF(res: Response) {
        const data = await this.getWorkOrdersReport();
        const doc = new PDFDocument({ margin: 50 });

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename=work-orders-report-${format(new Date(), 'yyyy-MM-dd')}.pdf`);

        doc.pipe(res);

        // Title
        doc.fontSize(20).text('Work Orders Report', { align: 'center' });
        doc.fontSize(10).text(`Generated: ${format(new Date(), 'PPpp')}`, { align: 'center' });
        doc.moveDown(2);

        // Table headers
        const headers = ['Title', 'Status', 'Priority', 'Asset', 'Technician'];
        const colWidths = [150, 80, 60, 100, 100];
        let y = doc.y;

        doc.fontSize(10).font('Helvetica-Bold');
        headers.forEach((header, i) => {
            const x = 50 + colWidths.slice(0, i).reduce((a, b) => a + b, 0);
            doc.text(header, x, y, { width: colWidths[i] });
        });

        doc.moveDown();
        doc.font('Helvetica');

        // Table rows
        data.slice(0, 30).forEach((row) => {
            y = doc.y;
            if (y > 700) {
                doc.addPage();
                y = 50;
            }

            const values = [
                row.title.substring(0, 25),
                row.status,
                row.priority,
                row.asset.substring(0, 15),
                row.technician.substring(0, 15),
            ];

            values.forEach((value, i) => {
                const x = 50 + colWidths.slice(0, i).reduce((a, b) => a + b, 0);
                doc.text(value, x, y, { width: colWidths[i] });
            });

            doc.moveDown(0.5);
        });

        // Summary
        doc.moveDown(2);
        doc.font('Helvetica-Bold').text('Summary:');
        doc.font('Helvetica')
            .text(`Total Work Orders: ${data.length}`)
            .text(`Total Cost: $${data.reduce((sum, wo) => sum + wo.cost, 0).toFixed(2)}`)
            .text(`Total Downtime: ${data.reduce((sum, wo) => sum + wo.downtime, 0)} minutes`);

        doc.end();
    }

    // Maintenance Cost per Asset Report
    async getMaintenanceCostReport() {
        const assets = await this.prisma.asset.findMany({
            include: {
                workOrders: {
                    select: { cost: true, downtime: true },
                },
            },
        });

        return assets.map((asset) => ({
            id: asset.id,
            name: asset.name,
            location: asset.location,
            serialNumber: asset.serialNumber,
            totalCost: asset.workOrders.reduce((sum, wo) => sum + (wo.cost || 0), 0),
            totalDowntime: asset.workOrders.reduce((sum, wo) => sum + (wo.downtime || 0), 0),
            workOrderCount: asset.workOrders.length,
        }));
    }

    // Downtime Report
    async getDowntimeReport() {
        const workOrders = await this.prisma.workOrder.findMany({
            where: {
                downtime: { gt: 0 },
            },
            include: {
                asset: { select: { name: true } },
            },
            orderBy: { downtime: 'desc' },
        });

        const totalDowntime = workOrders.reduce((sum, wo) => sum + (wo.downtime || 0), 0);

        return {
            totalDowntime,
            totalHours: (totalDowntime / 60).toFixed(2),
            workOrders: workOrders.map((wo) => ({
                id: wo.id,
                title: wo.title,
                asset: wo.asset?.name || 'N/A',
                downtime: wo.downtime,
                completedAt: wo.completedAt,
            })),
        };
    }
}
