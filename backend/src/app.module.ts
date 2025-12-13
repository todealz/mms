import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

// Core modules
import { PrismaModule } from './prisma/prisma.module';

// Feature modules
import { WorkOrdersModule } from './modules/work-orders/work-orders.module';
import { AssetsModule } from './modules/assets/assets.module';
import { TechniciansModule } from './modules/technicians/technicians.module';
import { PreventiveMaintenanceModule } from './modules/preventive-maintenance/preventive-maintenance.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { ReportsModule } from './modules/reports/reports.module';
import { AuthModule } from './modules/auth/auth.module';
import { AppController } from './app.controller';

@Module({
  imports: [
    // Serve uploaded files statically
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/uploads',
    }),

    // Database
    PrismaModule,

    // Feature modules
    AuthModule,
    DashboardModule,
    WorkOrdersModule,
    AssetsModule,
    TechniciansModule,
    PreventiveMaintenanceModule,
    ReportsModule,
  ],
  controllers: [AppController],
  providers: [],
})
export class AppModule { }
