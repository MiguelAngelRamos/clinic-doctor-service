// src/specialties/dto/update-specialty.dto.ts
import { IsOptional, IsString, MaxLength } from "class-validator";

export class UpdateSpecialtyDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  name?: string;

  @IsOptional()
  @IsString()
  description?: string;
}
