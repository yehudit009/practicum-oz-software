import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { PrismaClient } from '@prisma/client';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { Employee } from '@prisma/client';

@Injectable()
export class EmployeesService {
  constructor(private readonly databaseService: DatabaseService) {}

  async findAll(): Promise<Employee[]> {
    return this.databaseService.employee.findMany();
  }

  async findOne(id: number): Promise<Employee> {
    const employee = await this.databaseService.employee.findUnique({
      where: { id },
    });
    if (!employee) throw new NotFoundException(`Employee with ID ${id} not found`);
    return employee;
  }

  async create(createEmployeeDto: CreateEmployeeDto): Promise<Employee> {
    return this.databaseService.employee.create({
      data: createEmployeeDto,
    });
  }

  async update(id: number, updateEmployeeDto: UpdateEmployeeDto): Promise<Employee> {
    const existing = await this.databaseService.employee.findUnique({
      where: { id },
    });
    if (!existing) throw new NotFoundException(`Employee with ID ${id} not found`);

    return this.databaseService.employee.update({
      where: { id },
      data: updateEmployeeDto,
    });
  }

  async remove(id: number): Promise<Employee> {
    const existing = await this.databaseService.employee.findUnique({
      where: { id },
    });
    if (!existing) throw new NotFoundException(`Employee with ID ${id} not found`);

    return this.databaseService.employee.delete({
      where: { id },
    });
  }
}
