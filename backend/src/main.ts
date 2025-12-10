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
    .setTitle('Maintenance Management System API')
    .setDescription(`
## MMS API Documentation

This API provides endpoints for managing:
- **Work Orders** - Corrective maintenance requests
- **Assets** - Equipment and machinery
- **Technicians** - Maintenance personnel
- **Preventive Maintenance** - Scheduled maintenance tasks
- **Dashboard** - Overview statistics
- **Reports** - Export and analytics

### Authentication Status
⚠️ **Authentication is currently DISABLED**

All endpoints are publicly accessible. A default admin user is automatically applied to all requests.

To re-enable authentication, see the auth module documentation.
    `)
    .setVersion('1.0')
    .addTag('Dashboard', 'Overview statistics and charts')
    .addTag('Work Orders', 'Corrective maintenance management')
    .addTag('Assets', 'Equipment and asset management')
    .addTag('Technicians', 'Personnel management')
    .addTag('Preventive Maintenance', 'Scheduled maintenance tasks')
    .addTag('Reports', 'Data export and analytics')
    .addTag('Auth', 'Authentication (currently disabled)')
    // Commented: Add when auth is enabled
    // .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    customSiteTitle: 'MMS API Documentation',
    customfavIcon: 'https://nestjs.com/img/logo_text.svg',
    customCss: `
      .swagger-ui .topbar { display: none }
      .swagger-ui .info { margin: 30px 0 }
    `,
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
