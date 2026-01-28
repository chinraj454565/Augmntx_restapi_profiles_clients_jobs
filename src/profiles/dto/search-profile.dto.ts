import { Type } from 'class-transformer';
import { IsOptional, IsString, IsInt, Min } from 'class-validator';

export class SearchProfileDto {
  @IsOptional()
  @IsString()
  skills?: string; // React,Node,Python

  @IsOptional()
  @IsString()
  industries?: string; // Salesforce,Developer,Lead

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  expMin?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  expMax?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number = 10;
}
