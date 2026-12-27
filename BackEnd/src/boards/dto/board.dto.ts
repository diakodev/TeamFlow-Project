import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateBoardDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  title: string;
}

export class UpdateBoardDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  title: string;
}

export class CreateColumnDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  title: string;
}

export class UpdateColumnDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  title: string;
}

export class ReorderColumnsDto {
  @IsString({ each: true })
  columnIds: string[];
}
