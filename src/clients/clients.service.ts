import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SearchClientDto } from './dto/search-client.dto';

@Injectable()
export class ClientsService {
  constructor(private prisma: PrismaService) {}

  async search(query: SearchClientDto) {
    const { q, page = 1, limit = 10 } = query;

    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    const skip = (pageNumber - 1) * limitNumber;

    const where: any = {};

    // ✅ Search across ALL fields
    if (q && q.trim()) {
      const search = q.trim();

      where.OR = [
        { unique_id: { contains: search } },
        { name: { contains: search } },
        { email: { contains: search } },
        // { password: { contains: search } },
        { job_title: { contains: search } },
        { company: { contains: search } },
        { how: { contains: search } },
        { phone: { contains: search } },
      ];
    }

    const [data, total] = await Promise.all([
      this.prisma.clients.findMany({
        where,
        skip,
        take: limitNumber,
        orderBy: { id: 'desc' },
      }),
      this.prisma.clients.count({ where }),
    ]);

    return {
      data,
      meta: {
        total,
        page: pageNumber,
        limit: limitNumber,
        totalPages: Math.ceil(total / limitNumber),
      },
    };
  }
}
