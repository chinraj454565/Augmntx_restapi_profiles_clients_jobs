import { Test, TestingModule } from '@nestjs/testing';
import { RemoteJobsController } from './remote-jobs.controller';

describe('RemoteJobsController', () => {
  let controller: RemoteJobsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RemoteJobsController],
    }).compile();

    controller = module.get<RemoteJobsController>(RemoteJobsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
