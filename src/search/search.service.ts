import { Injectable } from '@nestjs/common';
import { MeiliSearch } from 'meilisearch';

@Injectable()
export class SearchService {
  private client: MeiliSearch;

  constructor() {
    this.client = new MeiliSearch({
      host: process.env.MEILI_HOST!,
      apiKey: process.env.MEILI_API_KEY!,
    });
  }

  profilesIndex() {
    return this.client.index(process.env.MEILI_INDEX_PROFILES || 'profiles');
  }
}
