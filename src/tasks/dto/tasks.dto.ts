import { IsIn, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class TasksDto {
  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  description!: string;

  @IsString()
  @IsNotEmpty()
  @IsIn(['new', 'in_progress', 'done'])
  status!: string;
}
