import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReportsService {
  constructor(private prisma: PrismaService) {}

  async createReport(reporterId: string, reportedUserId: string, reason: any, description?: string) {
    if (reporterId === reportedUserId) {
      throw new BadRequestException('You cannot report yourself');
    }

    return this.prisma.report.create({
      data: {
        reporterUserId: reporterId,
        reportedUserId,
        reason,
        description,
        status: 'OPEN',
      },
    });
  }
}
