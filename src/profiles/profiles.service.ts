import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SearchProfileDto } from './dto/search-profile.dto';

@Injectable()
export class ProfilesService {
  constructor(private prisma: PrismaService) {}

  async searchProfiles(query: SearchProfileDto) {
    const { skills, industries, expMin, expMax, page = 1, limit = 10 } = query;

    const skip = (page - 1) * limit;
    const bufferLimit = limit * 5; // extra records to handle exp filtering

    const where: any = {
      active: true,
      approval: 1,
    };

    /* 🔹 PARTIAL TITLE SEARCH */
    if (industries) {
      const industryArray = industries.split(',').map((i) => i.trim());
      where.OR = industryArray.map((industry) => ({
        primary_title: { contains: industry },
      }));
    }

    /* 🔹 SKILL AND SEARCH */
    if (skills) {
      const skillArray = skills.split(',').map((s) => s.trim());
      where.AND = skillArray.map((skill) => ({
        profiles_skills: {
          some: {
            name: { contains: skill },
            active: 1,
          },
        },
      }));
    }

    /* 🔹 DATABASE PAGINATION (STABLE) */
    const dbProfiles = await this.prisma.profiles.findMany({
      where,
      include: {
        profiles_skills: {
          where: { active: 1 },
          select: { name: true },
        },
      },
      orderBy: { last_modified: 'desc' },
      skip,
      take: bufferLimit,
    });

    /* 🔹 EXPERIENCE FILTER (IN MEMORY) */
    const expFiltered = dbProfiles.filter((profile) => {
      const exp = parseInt(profile.experience || '0');
      if (expMin && exp < expMin) return false;
      if (expMax && exp > expMax) return false;
      return true;
    });

    /* 🔹 FINAL PAGE SIZE */
    const finalProfiles = expFiltered.slice(0, limit);

    /* 🔹 TOTAL COUNT (WITHOUT EXP FILTER — BEST POSSIBLE FOR NOW) */
    const total = await this.prisma.profiles.count({ where });

    return {
      data: finalProfiles.map((p) => ({
        id: p.id,
        name: `${p.first_name} ${p.last_name}`,
        title: p.primary_title,
        experience: p.experience,
        city: p.city,
        country: p.country,
        photo: p.userPhoto,
        hourly_rate: p.pph,
        skills: p.profiles_skills.map((s) => s.name),
        profile_url: p.profile_url,
      })),
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }
}
