import { Module } from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { ProfilesController } from './profiles.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { SearchModule } from '../search/search.module';

@Module({
  imports: [PrismaModule, SearchModule], // 👈 REQUIRED
  controllers: [ProfilesController],
  providers: [ProfilesService],
})
export class ProfilesModule {}
