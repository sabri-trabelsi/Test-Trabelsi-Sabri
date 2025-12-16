import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Body,
  Param,
  ValidationPipe,
  Query,
} from '@nestjs/common';
import { EmployeesService } from './employees.trabelsi-sabri.service';
import { EmployeeDto } from './dto/employee.trabelsi-sabri.dto';

@Controller('employees')
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

  @Post('AddEmploye')
  async create(@Body(ValidationPipe) employeeDto: EmployeeDto) {
    return this.employeesService.create(employeeDto);
  }

  @Get('showEmployees')
  async findAll() {
    return this.employeesService.findAll();
  }

  @Get('showEmployee/:id')
  async findOne(@Param('id') id: string) {
    return this.employeesService.findOne(id);
  }

  @Get('searchByName/:fullName')
  async searchByName(@Param('fullName') fullName: string) {
    return this.employeesService.searchByName(fullName);
  }

  @Get('aboveAverage')
  async getAboveAverage() {
    return this.employeesService.getAboveAverage();
  }

  @Get('rank/:numRank')
  async searchByRank(@Param('numRank') numRank: string) {
    return this.employeesService.searchByRank(parseInt(numRank));
  }

  @Put('UpdateEmployee/:id')
  async update(
    @Param('id') id: string,
    @Body(ValidationPipe) employeeDto: EmployeeDto,
  ) {
    return this.employeesService.update(id, employeeDto);
  }

  @Delete('DeleteEmployee/:id')
  async remove(@Param('id') id: string) {
    const success = await this.employeesService.remove(id);
    return { success };
  }

  @Post('increaseSalary/:id')
  async increaseSalary(
    @Param('id') id: string,
    @Body(ValidationPipe) employeeDto: EmployeeDto,
  ) {
    return this.employeesService.increaseSalary(id, employeeDto.percentage || 0);
  }
}
