import { Controller, Get, Query } from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { SearchProfileDto } from './dto/search-profile.dto';

@Controller('profiles')
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}

  @Get('search')
  searchProfiles(@Query() query: SearchProfileDto) {
    return this.profilesService.searchProfiles(query);
  }
}
