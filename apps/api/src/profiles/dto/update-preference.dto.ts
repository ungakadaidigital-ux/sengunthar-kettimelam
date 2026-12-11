import { IsEnum, IsInt, IsOptional, IsString, Min } from 'class-validator';
import { MaritalStatus } from '@prisma/client';

export class UpdatePreferenceDto {
  @IsOptional() @IsInt() @Min(18) ageMin?: number;
  @IsOptional() @IsInt() @Min(18) ageMax?: number;
  @IsOptional() @IsInt() @Min(100) heightMinCm?: number;
  @IsOptional() @IsInt() @Min(100) heightMaxCm?: number;
  @IsOptional() @IsString() education?: string;
  @IsOptional() @IsString() occupation?: string;
  @IsOptional() @IsString() location?: string;
  @IsOptional() @IsEnum(MaritalStatus) maritalStatus?: MaritalStatus;
}
