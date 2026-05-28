// src/specialties/dto/create-specialty.dto.ts
import { IsOptional, IsString, MaxLength } from "class-validator";

export class CreateSpecialtyDto {
  @IsString()
  @MaxLength(100)
  name!: string;

  @IsOptional()
  @IsString()
  description?: string;
}
