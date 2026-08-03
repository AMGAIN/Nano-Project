import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class IotGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  handleConnection() {
    console.log('Frontend Connected');
  }

  handleDisconnect() {
    console.log('Frontend Disconnected');
  }

  sendSensorData(value1: number, value2: number) {
    this.server.emit('sensor-data', {
      value1,
      value2,
    });
  }
}