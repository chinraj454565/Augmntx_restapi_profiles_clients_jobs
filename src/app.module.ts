import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { ProfilesModule } from './profiles/profiles.module';
import { ClientsModule } from './clients/clients.module';
import { SearchModule } from './search/search.module';
import { CacheModule } from '@nestjs/cache-manager';
// import { RedisModule } from './redis/redis.module';
// import { RedisTestController } from './redis-test/redis-test.controller';
import { RemoteJobsModule } from './remote-jobs/remote-jobs.module';
import { JobsModule } from './jobs/jobs.module';
import * as redisStore from 'cache-manager-redis-store';

@Module({
  imports: [
    PrismaModule,
    ProfilesModule,
    ClientsModule,
    SearchModule,
    // CacheModule.register({
    //   store: redisStore as any,
    //   host: 'localhost',
    //   port: 6379,
    //   ttl: 60, // default 60 seconds cache
    // }),
    // RedisModule,
    RemoteJobsModule,
    JobsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
