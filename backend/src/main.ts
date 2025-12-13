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
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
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
# 🛠️ MMS API - Maintenance Management System

Welcome to the MMS API! This system helps you manage maintenance operations for your equipment and facilities.

---

## 🚀 Quick Start Guide

Follow these steps to get started with the API:

| Step | Action | Endpoint |
|------|--------|----------|
| **1** | Create a Technician | \`POST /api/technicians\` |
| **2** | Add an Asset (equipment) | \`POST /api/assets\` |
| **3** | Create a Work Order | \`POST /api/work-orders\` |
| **4** | Assign Technician to Work Order | \`PATCH /api/work-orders/{id}\` |
| **5** | Update Work Order Status | \`PATCH /api/work-orders/{id}/status\` |
| **6** | View Dashboard Statistics | \`GET /api/dashboard/stats\` |
| **7** | Generate Reports | \`GET /api/reports/work-orders\` |

---

## 📋 Main Features

- **Work Orders** - Create and track corrective maintenance tasks
- **Assets** - Manage your equipment and machinery inventory
- **Technicians** - Organize your maintenance personnel
- **Preventive Maintenance** - Schedule recurring maintenance tasks
- **Dashboard** - View real-time statistics and charts
- **Reports** - Export data in CSV, PDF, or JSON format

---

## ⚠️ Authentication Status

> **🔓 Authentication is currently DISABLED (Development Mode)**

All endpoints are publicly accessible without login.
A default admin user is automatically applied to all requests.

*To enable authentication in production, see the Auth section documentation.*

---

## 💡 Tips for Non-Technical Users

- Click on any endpoint section below to expand it
- Use the "Try it out" button to test endpoints directly
- Required fields are marked with a red asterisk (*)
- Hovering over fields shows their descriptions
    `)
    .setVersion('1.0')
    .setContact('MMS Support', '', 'support@mms.local')
    // Tags ordered by typical user workflow
    .addTag('🔐 Auth', 'Authentication endpoints (Currently DISABLED - Development Mode)')
    .addTag('👷 Technicians', 'Manage maintenance personnel - Create, update, and organize your technicians')
    .addTag('🏭 Assets', 'Manage equipment and machinery - Track your assets and their maintenance history')
    .addTag('📋 Work Orders', 'Corrective maintenance tasks - Create, assign, and track repair requests')
    .addTag('📅 Preventive Maintenance', 'Scheduled maintenance - Set up recurring maintenance tasks')
    .addTag('📊 Dashboard', 'Overview statistics - View charts, counts, and recent activity')
    .addTag('📈 Reports', 'Data export and analytics - Download reports in CSV, PDF, or JSON format')
    // Commented: Add when auth is enabled
    // .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    customSiteTitle: 'MMS API - Maintenance Management System',
    customfavIcon: 'https://nestjs.com/img/logo_text.svg',
    customCss: `
      .swagger-ui .topbar { display: none }
      .swagger-ui .info { margin: 30px 0 }
      .swagger-ui .info .title { font-size: 2.5em; }
      .swagger-ui .info .description { font-size: 1.1em; line-height: 1.6; }
      .swagger-ui .info table { margin: 20px 0; }
      .swagger-ui .info th, .swagger-ui .info td { padding: 8px 16px; }
      .swagger-ui .opblock-tag { font-size: 1.2em; }
    `,
    swaggerOptions: {
      docExpansion: 'none', // Collapse all sections by default
      filter: true, // Enable search/filter
      showRequestDuration: true, // Show request duration
      persistAuthorization: true,
      tagsSorter: 'alpha', // Sort tags alphabetically (but they're already ordered with emojis)
      operationsSorter: 'alpha', // Sort operations alphabetically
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
