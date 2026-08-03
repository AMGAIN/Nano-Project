import { Module } from '@nestjs/common';
import { IotController } from './iot.controller';
import { IotService } from './iot.service';
import { IotGateway } from './iot.gateway';

@Module({
  controllers: [IotController],
  providers: [IotService, IotGateway],
})
export class IotModule {}