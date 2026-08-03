import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { IotService } from './iot.service';

@Controller('iot')
export class IotController {
  constructor(private readonly iotService: IotService) {}

  @Get('latest')
  getLatest() {
    return this.iotService.getLatestValue();
  }
}
