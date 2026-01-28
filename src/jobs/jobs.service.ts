import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class JobsService {
  constructor(private prisma: PrismaService) {}

  async getFilteredJobs(query: any) {
    const {
      skills,
      expMin,
      expMax,
      locations,
      employmentType,
      fromDate,
      toDate,
      page = 1,
      limit = 10,
    } = query;

    const where: string[] = [];
    const values: any[] = [];

    // ✅ Only active jobs
    where.push(`status = 1`);

    // 🔹 Skills filter (case-insensitive, partial match)
    if (skills) {
      const skillList = skills.split(',');
      const skillConditions = skillList.map((skill) => {
        values.push(`%${skill.trim()}%`);
        return `technical_skills LIKE ?`;
      });
      where.push(`(${skillConditions.join(' OR ')})`);
    }

    // 🔹 Experience
    if (expMin) {
      where.push(`experience >= ?`);
      values.push(Number(expMin));
    }

    if (expMax) {
      where.push(`experience <= ?`);
      values.push(Number(expMax));
    }

    // 🔹 Location (LIKE instead of IN)
    if (locations) {
      const locationList = locations.split(',');
      const locationConditions = locationList.map((loc) => {
        values.push(`%${loc.trim()}%`);
        return `location LIKE ?`;
      });
      where.push(`(${locationConditions.join(' OR ')})`);
    }

    // 🔹 Employment type (case-insensitive)
    if (employmentType) {
      values.push(`%${employmentType.toLowerCase()}%`);
      where.push(`LOWER(employment_type) LIKE ?`);
    }

    // 🔹 Date filter for DATE column (BEST & FASTEST)
    if (fromDate && toDate) {
      where.push(`creation_date >= ? AND creation_date <= ?`);
      values.push(fromDate, toDate);
    }

    const offset = (Number(page) - 1) * Number(limit);
    console.log('SQL WHERE:', where.join(' AND '));
    console.log('SQL VALUES:', values);

    // 🔥 FINAL SQL
    const dataQuery = `
      SELECT *
      FROM requirements
      WHERE ${where.join(' AND ')}
      ORDER BY creation_date DESC
      LIMIT ? OFFSET ?
    `;

    const countQuery = `
      SELECT COUNT(*) as total
      FROM requirements
      WHERE ${where.join(' AND ')}
    `;

    const data = await this.prisma.$queryRawUnsafe(
      dataQuery,
      ...values,
      Number(limit),
      offset,
    );

    const countResult: any = await this.prisma.$queryRawUnsafe(
      countQuery,
      ...values,
    );

    return {
      data,
      total: Number(countResult[0]?.total || 0),
      page: Number(page),
      totalPages: Math.ceil(Number(countResult[0]?.total || 0) / Number(limit)),
    };
  }
}

// GET http://localhost:3000/jobs
// GET http://localhost:3000/jobs?skills=JavaScript,SQL&expMin=2&expMax=5
// http://localhost:3000/jobs?locations=Bangalore,Mumbai&employmentType=Contract
// GET http://localhost:3000/jobs?datePosted=week
// GET http://localhost:3000/jobs?skills=Apex,LWC&expMin=3&locations=Mumbai&employmentType=Contract&datePosted=month&page=1&limit=10
