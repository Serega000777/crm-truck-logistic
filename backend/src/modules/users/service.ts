import { prisma } from '../../lib/prisma.js';

export const usersService = {
  upsertTelegramUser(input: {
    telegramId: string;
    name: string;
    username?: string;
  }) {
    return prisma.user.upsert({
      where: { telegramId: input.telegramId },
      update: {
        name: input.name,
      },
      create: {
        telegramId: input.telegramId,
        name: input.name,
      },
    });
  },

  getByTelegramId(telegramId: string) {
    return prisma.user.findUnique({
      where: { telegramId },
    });
  },

  updateRole(telegramId: string, role: 'DRIVER' | 'MANAGER' | 'CEO') {
    return prisma.user.update({
      where: { telegramId },
      data: { role },
    });
  },
};
