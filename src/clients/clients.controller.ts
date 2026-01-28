import { Controller, Get, Query } from '@nestjs/common';
import { ClientsService } from './clients.service';
import { SearchClientDto } from './dto/search-client.dto';

@Controller('clients')
export class ClientsController {
  constructor(private readonly service: ClientsService) {}

  // ✅ GET /clients/search?q=...
  @Get('search')
  search(@Query() query: SearchClientDto) {
    return this.service.search(query);
  }
}
