import { Router } from 'express';
import { z } from 'zod';
import { requireTelegramAuth } from '../lib/tma-auth.js';
import { usersService } from '../modules/users/service.js';

export const usersRouter = Router();

const roleSchema = z.object({
  role: z.enum(['DRIVER', 'MANAGER', 'CEO']),
});

usersRouter.get('/me', requireTelegramAuth, async (req, res) => {
  const telegramUser = req.telegramUser!;
  const name = telegramUser.username || [telegramUser.firstName, telegramUser.lastName].filter(Boolean).join(' ') || String(telegramUser.id);
  const user = await usersService.upsertTelegramUser({
    telegramId: String(telegramUser.id),
    name,
    username: telegramUser.username,
  });

  res.json({
    ok: true,
    item: {
      id: user.id,
      telegramId: user.telegramId,
      name: user.name,
      role: user.role,
    },
  });
});

usersRouter.patch('/me/role', requireTelegramAuth, async (req, res) => {
  const telegramUser = req.telegramUser!;
  const input = roleSchema.parse(req.body);
  const user = await usersService.updateRole(String(telegramUser.id), input.role);

  res.json({
    ok: true,
    item: {
      id: user.id,
      telegramId: user.telegramId,
      name: user.name,
      role: user.role,
    },
  });
});
