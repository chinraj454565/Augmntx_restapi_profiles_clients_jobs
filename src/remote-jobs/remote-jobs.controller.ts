// requirements.controller.ts
import { Controller, Get, Query } from '@nestjs/common';
import { RemoteJobsService } from './remote-jobs.service';
import { SearchJobsDto } from './dto/search-jobs.dto';

@Controller('remote-jobs')
export class RemoteJobsController {
  constructor(private readonly service: RemoteJobsService) {}

  @Get()
  getJobs(@Query() query: SearchJobsDto) {
    return this.service.searchJobs(query);
  }
}
