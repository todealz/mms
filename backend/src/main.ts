import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global prefix for all routes
  app.setGlobalPrefix('api');

  // Enable CORS for frontend
  app.enableCors({
    origin: process.env.FRONTEND_URL
      ? (process.env.FRONTEND_URL.startsWith('http') ? process.env.FRONTEND_URL : `https://${process.env.FRONTEND_URL}`)
      : true, // Fallback: Allow all origins (for development/staging)
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // ============================================
  // SWAGGER DOCUMENTATION
  // ============================================
  const config = new DocumentBuilder()
    .setTitle('Maintenance Management System (MMS)')
    .setDescription(`
<div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
  <h2 style="margin-top: 0; color: #2c3e50;">🚀 Visual Quick Start Dashboard</h2>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; margin-top: 15px;">
    
    <!-- Create Work Order -->
    <a href="#/Daily Operations/WorkOrdersController_create" style="text-decoration: none; color: inherit;">
      <div style="background: white; padding: 15px; border-left: 5px solid #28a745; border-radius: 4px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); transition: transform 0.2s;">
        <div style="font-weight: bold; font-size: 1.1em; color: #28a745;">🛠 Create Work Order</div>
        <div style="font-size: 0.8em; color: #666; margin: 5px 0;">POST /api/work-orders</div>
        <div style="font-size: 0.9em; color: #333;">"Use this to report a new maintenance problem."</div>
      </div>
    </a>

    <!-- View All Work Orders -->
    <a href="#/Daily Operations/WorkOrdersController_findAll" style="text-decoration: none; color: inherit;">
      <div style="background: white; padding: 15px; border-left: 5px solid #007bff; border-radius: 4px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
        <div style="font-weight: bold; font-size: 1.1em; color: #007bff;">📋 View All Work Orders</div>
        <div style="font-size: 0.8em; color: #666; margin: 5px 0;">GET /api/work-orders</div>
        <div style="font-size: 0.9em; color: #333;">"See all maintenance requests and track their progress."</div>
      </div>
    </a>

    <!-- Manage Assets -->
    <a href="#/Asset & Equipment Management/AssetsController_findAll" style="text-decoration: none; color: inherit;">
      <div style="background: white; padding: 15px; border-left: 5px solid #ffc107; border-radius: 4px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
        <div style="font-weight: bold; font-size: 1.1em; color: #ffc107;">🧰 Manage Assets</div>
        <div style="font-size: 0.8em; color: #666; margin: 5px 0;">GET /api/assets</div>
        <div style="font-size: 0.9em; color: #333;">"Register new equipment or update existing inventory."</div>
      </div>
    </a>

    <!-- Manage Technicians -->
    <a href="#/Administration/TechniciansController_findAll" style="text-decoration: none; color: inherit;">
      <div style="background: white; padding: 15px; border-left: 5px solid #17a2b8; border-radius: 4px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
        <div style="font-weight: bold; font-size: 1.1em; color: #17a2b8;">👷 Manage Technicians</div>
        <div style="font-size: 0.8em; color: #666; margin: 5px 0;">GET /api/technicians</div>
        <div style="font-size: 0.9em; color: #333;">"Add or update maintenance staff details."</div>
      </div>
    </a>

  </div>
</div>

<div style="margin-top: 20px;">
  <p><strong>👋 Welcome!</strong> Select a task above or browse the sections below.</p>
</div>
    `)
    .setVersion('1.0')
    // Tags ordered by typical user workflow
    .addTag('Daily Operations', 'Core day-to-day maintenance tasks')
    .addTag('Asset & Equipment Management', 'Inventory and equipment tracking')
    .addTag('Preventive Maintenance', 'Scheduled recurring tasks')
    .addTag('Monitoring & Reports', 'Statistics and analytics')
    .addTag('Administration', 'System and staff management')
    .addTag('Authentication', 'Login and session management (Advanced)')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    customSiteTitle: 'MMS - Maintenance Manager System',
    customfavIcon: 'https://nestjs.com/img/logo_text.svg',
    customCss: `
      .swagger-ui .topbar { display: none }
      .swagger-ui .info { margin: 20px 0; }
      .swagger-ui .opblock-summary-description { font-weight: bold; color: #444; }
    `,
    swaggerOptions: {
      docExpansion: 'none',
      defaultModelsExpandDepth: -1, // Hide schemas by default
      filter: true,
      showRequestDuration: true,
      persistAuthorization: true,
      operationsSorter: 'alpha',
    },
  });

  // ============================================
  // JWT AUTH GUARD - DISABLED
  // Uncomment to enable global authentication
  // ============================================
  // const reflector = app.get(Reflector);
  // app.useGlobalGuards(new JwtAuthGuard(), new RolesGuard(reflector));

  const port = process.env.PORT || 3000;
  await app.listen(port);

  console.log(`
  ╔════════════════════════════════════════════════════════════╗
  ║     Maintenance Management System - Backend Started        ║
  ╠════════════════════════════════════════════════════════════╣
  ║  🚀 Server:    http://localhost:${port}                       ║
  ║  📚 API Docs:  http://localhost:${port}/api/docs              ║
  ║  ⚡ Status:    Authentication DISABLED                     ║
  ╚════════════════════════════════════════════════════════════╝
  `);
}

bootstrap();
