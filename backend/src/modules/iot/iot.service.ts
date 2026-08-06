import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { SerialPort } from 'serialport';
import { ReadlineParser } from '@serialport/parser-readline';
import { IotGateway } from './iot.gateway';

@Injectable()
export class IotService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(IotService.name);
  private port: SerialPort;
  private value1 = 0;
  private value2 = 0;

  constructor(private readonly gateway: IotGateway) {}

  onModuleInit() {
    this.connect();
  }

  private connect() {
    const path = process.env.SERIAL_PORT || 'COM7';

    this.port = new SerialPort({
      path,
      baudRate: 115200,
    });

    this.port.on('open', () => {
      this.logger.log(`Serial port ${path} opened`);
    });

    this.port.on('error', (err) => {
      this.logger.error(`Serial port error: ${err.message}`);
    });

    this.port.on('close', () => {
      this.logger.warn('Serial port closed, retrying in 3s...');
      setTimeout(() => this.connect(), 3000);
    });

    const parser = this.port.pipe(new ReadlineParser({ delimiter: '\n' }));

    parser.on('data', (data: string) => {
      const [v1, v2] = data.trim().split(',');

      const value1 = Number(v1);
      const value2 = Number(v2);

      if (!isNaN(value1) && !isNaN(value2)) {
        this.value1 = value1;
        this.value2 = value2;

        this.logger.debug(`Sensor => ${this.value1}, ${this.value2}`);

        this.gateway.sendSensorData(this.value1, this.value2);
      }
    });
  }

  onModuleDestroy() {
    if (this.port?.isOpen) {
      this.port.close();
    }
  }

  getLatestValue() {
    return {
      value1: this.value1,
      value2: this.value2,
    };
  }
}