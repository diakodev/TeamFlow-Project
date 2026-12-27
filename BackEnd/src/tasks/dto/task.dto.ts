import { IsIn, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export type Priority = 'Low' | 'Medium' | 'High';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  title: string;

  @IsString()
  @IsOptional()
  @MaxLength(5000)
  description?: string;

  @IsString()
  @IsOptional()
  dueDate?: string; // YYYY-MM-DD

  @IsIn(['Low', 'Medium', 'High'])
  @IsOptional()
  priority?: Priority;
}

export class UpdateTaskDto {
  @IsString()
  @IsOptional()
  @MaxLength(200)
  title?: string;

  @IsString()
  @IsOptional()
  @MaxLength(5000)
  description?: string | null;

  @IsString()
  @IsOptional()
  dueDate?: string | null;

  @IsIn(['Low', 'Medium', 'High'])
  @IsOptional()
  priority?: Priority | null;
}

export class MoveTaskDto {
  @IsString()
  @IsNotEmpty()
  destinationColumnId: string;

  @IsNotEmpty()
  position: number;
}

export class ReorderTasksDto {
  @IsString({ each: true })
  taskIds: string[];
}
