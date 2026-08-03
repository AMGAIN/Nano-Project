import { Injectable, OnModuleInit } from '@nestjs/common';
import { SerialPort } from 'serialport';
import { ReadlineParser } from '@serialport/parser-readline';
import { IotGateway } from './iot.gateway';

@Injectable()
export class IotService implements OnModuleInit {
  private value1 = 0;
  private value2 = 0;

  constructor(
    private readonly gateway: IotGateway,
  ) {}

  onModuleInit() {
    const port = new SerialPort({
      path: 'COM3',
      baudRate: 9600,
    });

    const parser = port.pipe(
      new ReadlineParser({
        delimiter: '\n',
      }),
    );

    parser.on('data', (data) => {
      const [v1, v2] = data.trim().split(',');

      const value1 = Number(v1);
      const value2 = Number(v2);

      if (!isNaN(value1) && !isNaN(value2)) {
        this.value1 = value1;
        this.value2 = value2;

        console.log(
          `Sensor => ${this.value1}, ${this.value2}`,
        );

        this.gateway.sendSensorData(
          this.value1,
          this.value2,
        );
      }
    });
  }

  getLatestValue() {
    return {
      value1: this.value1,
      value2: this.value2,
    };
  }
}