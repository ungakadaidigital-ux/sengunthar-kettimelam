import { IsEnum, IsInt, IsOptional, IsString, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';
import { Gender, MaritalStatus } from '@prisma/client';

export class SearchProfileDto {
  @IsOptional() @IsEnum(Gender) gender?: Gender;
  @IsOptional() @Type(() => Number) @IsInt() @Min(18) @Max(70) ageMin?: number;
  @IsOptional() @Type(() => Number) @IsInt() @Min(18) @Max(70) ageMax?: number;
  @IsOptional() @IsString() location?: string;
  @IsOptional() @IsString() education?: string;
  @IsOptional() @IsString() occupation?: string;
  @IsOptional() @IsString() kootam?: string;
  @IsOptional() @IsEnum(MaritalStatus) maritalStatus?: MaritalStatus;
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) page?: number = 1;
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) pageSize?: number = 10;
}
