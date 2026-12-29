import {
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { Gender, MaritalStatus } from '@prisma/client';

export class UpdateProfileDto {
  @IsOptional() @IsString() fullName?: string;
  @IsOptional() @IsEnum(Gender) gender?: Gender;
  @IsOptional() @IsDateString() dob?: string;
  @IsOptional() @IsInt() @Min(100) heightCm?: number;
  @IsOptional() @IsEnum(MaritalStatus) maritalStatus?: MaritalStatus;

  @IsOptional() @IsString() highestEducation?: string;
  @IsOptional() @IsString() occupation?: string;
  @IsOptional() @IsString() companyName?: string;
  @IsOptional() @IsString() employedIn?: string;
  @IsOptional() @IsInt() @Min(0) annualIncome?: number;
  @IsOptional() @IsString() workLocation?: string;
  @IsOptional() @IsString() city?: string;
  @IsOptional() @IsString() state?: string;
  @IsOptional() @IsString() pincode?: string;

  @IsOptional() @IsString() kootam?: string;
  @IsOptional() @IsString() subCaste?: string;

  @IsOptional() @IsString() diet?: string;
  @IsOptional() @IsString() smoking?: string;
  @IsOptional() @IsString() drinking?: string;
  @IsOptional() @IsString() physicalStatus?: string;

  @IsOptional() @IsString() aboutMe?: string;
}
