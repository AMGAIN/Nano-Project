import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { IotModule } from './modules/iot/iot.module';
import { UserModule } from './modules/user/user.module';

@Module({
  imports: [IotModule, UserModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
