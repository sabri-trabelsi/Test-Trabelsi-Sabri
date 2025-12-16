import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayInit,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Employee } from './employee.trabelsi-sabri.entity';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class EmployeesGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer() 
  server!: Server;

  afterInit() {
    console.log('WebSocket Gateway initialized');
  }

  handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
  }

  notifySalaryAlert(employee: Employee) {
    this.server.emit('salaryAlert', {
      message: `Employee ${employee.fullName} has a salary that exceed 4000dt`,
      employee: {
        fullName: employee.fullName,
        salary: employee.salary,
      },
      timestamp: new Date(),
    });
  }
}
