import { prisma } from '../../lib/prisma.js';
import type { PeriodPlanInput } from '../../lib/validation.js';

export const plansService = {
  async upsert(input: PeriodPlanInput) {
    const existing = await prisma.periodPlan.findFirst({
      where: {
        period: input.period,
        fromDate: new Date(input.fromDate),
        toDate: new Date(input.toDate),
        vehicleId: input.vehicleId ?? null,
      },
    });

    if (existing) {
      return prisma.periodPlan.update({
        where: { id: existing.id },
        data: {
          amount: input.amount,
        },
      });
    }

    return prisma.periodPlan.create({
      data: {
        period: input.period,
        fromDate: new Date(input.fromDate),
        toDate: new Date(input.toDate),
        amount: input.amount,
        vehicleId: input.vehicleId,
      },
    });
  },

  getForRange(input: { period: string; fromDate: string; toDate: string; vehicleId?: string }) {
    return prisma.periodPlan.findFirst({
      where: {
        period: input.period,
        fromDate: new Date(input.fromDate),
        toDate: new Date(input.toDate),
        vehicleId: input.vehicleId ?? null,
      },
    });
  },
};
