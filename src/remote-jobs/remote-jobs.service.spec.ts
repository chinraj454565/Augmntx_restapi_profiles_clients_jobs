import { Test, TestingModule } from '@nestjs/testing';
import { RemoteJobsService } from './remote-jobs.service';

describe('RemoteJobsService', () => {
  let service: RemoteJobsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RemoteJobsService],
    }).compile();

    service = module.get<RemoteJobsService>(RemoteJobsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
