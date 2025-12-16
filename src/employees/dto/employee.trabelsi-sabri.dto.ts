import { IsString, IsNumber, Min, Max, IsNotEmpty, IsOptional } from 'class-validator';

export class EmployeeDto {
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  fullName?: string;

  @IsNumber()
  @Min(1)
  @Max(3)
  @IsOptional()
  rank?: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  salary?: number;

  @IsNumber()
  @Min(0)
  @Max(100)
  @IsOptional()
  percentage?: number;
}
