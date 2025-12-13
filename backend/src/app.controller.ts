import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('⚙️ System')
@Controller()
export class AppController {
  @Get()
  @ApiOperation({
    summary: 'System Status & Info',
    description: 'Check if the API is running and get connection details.',
  })
  @ApiResponse({ status: 200, description: 'System is online' })
  getRootInfo() {
    return {
      system: 'Maintenance Management System (MMS) API',
      status: 'online',
      documentation: '/api/docs',
      last_deployment: new Date().toISOString(),
      timestamp: Date.now(),
    };
  }
}
