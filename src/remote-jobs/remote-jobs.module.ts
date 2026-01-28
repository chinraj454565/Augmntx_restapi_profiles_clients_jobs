import { Module } from '@nestjs/common';
import { RemoteJobsService } from './remote-jobs.service';
import { RemoteJobsController } from './remote-jobs.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [RemoteJobsService],
  controllers: [RemoteJobsController],
})
export class RemoteJobsModule {}
