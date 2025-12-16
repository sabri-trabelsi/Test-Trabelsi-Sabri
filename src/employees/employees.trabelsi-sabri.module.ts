import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeesService } from './employees.trabelsi-sabri.service';
import { EmployeesController } from './employees.trabelsi-sabri.controller';
import { Employee } from './employee.trabelsi-sabri.entity';
import { EmployeesGateway } from './employees.trabelsi-sabri.gateway';

@Module({
  imports: [TypeOrmModule.forFeature([Employee])],
  controllers: [EmployeesController],
  providers: [EmployeesService, EmployeesGateway],
})
export class EmployeesModule {}
