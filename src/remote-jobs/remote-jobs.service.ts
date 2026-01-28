//RemoteJobsService

// requirements.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RemoteJobsService {
  constructor(private prisma: PrismaService) {}

  async searchJobs(query: any) {
    const {
      search,
      skills,
      expMin,
      expMax,
      location,
      employmentType,
      datePosted,
      page = 1,
      limit = 10,
    } = query;

    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    const skip = (pageNumber - 1) * limitNumber;

    const where: any = {
      status: 1,
      approval: 1,
    };

    /**
     * 🔍 Keyword Search (Job Title + Description)
     */
    if (search) {
      where.OR = [
        { job_title: { contains: search } },
        { job_description: { contains: search } },
      ];
    }

    /**
     * 🛠 Skills Filter
     */
    if (skills) {
      const skillList = skills.split(',').map((s) => s.trim());

      where.AND = skillList.map((skill) => ({
        technical_skills: {
          contains: skill,
        },
      }));
    }

    /**
     * 📊 Experience Range
     */
    if (expMin || expMax) {
      where.experience = {
        gte: expMin ? Number(expMin) : 0,
        lte: expMax ? Number(expMax) : 50,
      };
    }

    /**
     * 📍 Location Filter
     */
    if (location) {
      where.location = {
        in: location.split(',').map((l) => l.trim()),
      };
    }

    /**
     * 💼 Employment Type
     */
    if (employmentType) {
      where.employment_type = {
        equals: employmentType,
      };
    }

    /**
     * 📅 Date Posted Filter
     * Example:
     * 3 = last 3 days
     * 7 = last week
     * 30 = last month
     */
    if (datePosted) {
      const days = Number(datePosted);
      const pastDate = new Date();
      pastDate.setDate(pastDate.getDate() - days);

      where.creation_date = {
        gte: pastDate,
      };
    }

    /**
     * 🚀 Query Execution
     */
    const [data, total] = await Promise.all([
      this.prisma.requirements.findMany({
        where,
        skip,
        take: limitNumber,
        orderBy: { creation_date: 'desc' },
      }),
      this.prisma.requirements.count({ where }),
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
