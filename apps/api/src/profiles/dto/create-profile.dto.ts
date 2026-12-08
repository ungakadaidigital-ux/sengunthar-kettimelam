import { IsBoolean, IsDateString, IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';
import { Gender, MaritalStatus } from '@prisma/client';

export class CreateProfileDto {
  @IsString() @IsNotEmpty() fullName!: string;
  @IsEnum(Gender) gender!: Gender;
  @IsDateString() dob!: string;
  @IsInt() @Min(100) heightCm!: number;
  @IsEnum(MaritalStatus) maritalStatus!: MaritalStatus;
  
  @IsOptional() @IsString() highestEducation?: string;
  @IsOptional() @IsString() occupation?: string;
  @IsOptional() @IsString() aboutMe?: string;
  
  @IsBoolean() allowPhotoSharing!: boolean;
}
