import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, MoreThanOrEqual } from 'typeorm';
import { Employee } from './employee.trabelsi-sabri.entity';
import { EmployeeDto } from './dto/employee.trabelsi-sabri.dto';
import { ObjectId } from 'mongodb';
import { EmployeesGateway } from './employees.trabelsi-sabri.gateway';

@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(Employee)
    private employeeRepository: Repository<Employee>,
    private readonly employeesGateway: EmployeesGateway,
  ) {}

  async create(employeeDto: EmployeeDto): Promise<Employee> {
    const employee = this.employeeRepository.create(employeeDto);
    const savedEmployee = await this.employeeRepository.save(employee);
    
    // Check if salary exceeds 4000
    if (savedEmployee.salary > 4000) {
      this.employeesGateway.notifySalaryAlert(savedEmployee);
    }
    
    return savedEmployee;
  }

  async findAll(): Promise<Employee[]> {
    return this.employeeRepository.find();
  }

  async findOne(id: string): Promise<Employee | null> {
    return this.employeeRepository.findOne({
      where: { _id: new ObjectId(id) },
    });
  }

  async searchByName(fullName: string): Promise<Employee[]> {
    return this.employeeRepository.find({
      where: { fullName: { $regex: fullName, $options: 'i' } as any },
    });
  }

  async getAboveAverage(): Promise<Employee[]> {
    const employees = await this.employeeRepository.find();
    
    if (employees.length === 0) {
      return [];
    }

    const totalSalary = employees.reduce((sum, emp) => sum + emp.salary, 0);
    const averageSalary = totalSalary / employees.length;

    return employees.filter((emp) => emp.salary > averageSalary);
  }

  async searchByRank(numRank: number): Promise<Employee[]> {
    return this.employeeRepository.find({
      where: { rank: { $gte: numRank } as any },
    });
  }

  async update(id: string, employeeDto: EmployeeDto): Promise<Employee | null> {
    await this.employeeRepository.update(
      { _id: new ObjectId(id) },
      employeeDto,
    );
    const updatedEmployee = await this.findOne(id);
    
    // Check if salary exceeds 4000
    if (updatedEmployee && updatedEmployee.salary > 4000) {
      this.employeesGateway.notifySalaryAlert(updatedEmployee);
    }
    
    return updatedEmployee;
  }

  async remove(id: string): Promise<boolean> {
    const result = await this.employeeRepository.delete({
      _id: new ObjectId(id),
    });
    return (result.affected || 0) > 0;
  }

  async increaseSalary(id: string, percent: number): Promise<Employee | null> {
    const employee = await this.findOne(id);
    if (employee) {
      employee.salary = employee.salary * (1 + percent / 100);
      const savedEmployee = await this.employeeRepository.save(employee);
      
      // Check if salary exceeds 4000
      if (savedEmployee.salary > 4000) {
        this.employeesGateway.notifySalaryAlert(savedEmployee);
      }
      
      return savedEmployee;
    }
    return null;
  }
}
