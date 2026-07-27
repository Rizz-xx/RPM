import { Controller, Get } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { ResponseMessage } from '../common/decorators/response-message.decorator';

@Controller('dashboard')
export class DashboardController {
  constructor(
    private readonly dashboardService: DashboardService,
  ) {}

  @Get()
  @ResponseMessage('Data dashboard berhasil diambil')
  async getStatistics() {
    return this.dashboardService.getStatistics();
  }
}