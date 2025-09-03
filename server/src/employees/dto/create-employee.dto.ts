import { IsString, IsBoolean } from 'class-validator';

export class CreateEmployeeDto {
  @IsString()
  name: string;

  @IsString()
  role: string;

  @IsBoolean()
  isActive: boolean;
}
