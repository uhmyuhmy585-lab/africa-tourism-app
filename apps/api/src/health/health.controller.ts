import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Health')
@Controller({ path: 'health', version: '1' })
export class HealthController {
  @Get()
  @ApiOperation({ summary: 'Check API availability' })
  check() {
    return {
      status: 'ok',
      application: 'Africa Explorer API',
      timestamp: new Date().toISOString(),
    };
  }
}
