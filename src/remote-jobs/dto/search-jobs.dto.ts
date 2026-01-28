import { ApiPropertyOptional } from '@nestjs/swagger';

export class SearchJobsDto {
  @ApiPropertyOptional({ example: 'salesforce' })
  search?: string;

  @ApiPropertyOptional({ example: 'apex,lwc' })
  skills?: string;

  @ApiPropertyOptional({ example: 3 })
  expMin?: number;

  @ApiPropertyOptional({ example: 8 })
  expMax?: number;

  @ApiPropertyOptional({ example: 'Bangalore,Mumbai' })
  location?: string;

  @ApiPropertyOptional({ example: 'Contract' })
  employmentType?: string;

  @ApiPropertyOptional({
    example: 7,
    description: 'Jobs posted in last X days',
  })
  datePosted?: number;

  @ApiPropertyOptional({ example: 1 })
  page?: number;

  @ApiPropertyOptional({ example: 10 })
  limit?: number;
}
