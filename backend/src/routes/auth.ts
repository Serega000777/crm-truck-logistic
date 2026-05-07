import { Router } from 'express';
import { requireTelegramAuth } from '../lib/tma-auth.js';

export const authRouter = Router();

authRouter.get('/me', requireTelegramAuth, (req, res) => {
  res.json({
    ok: true,
    item: {
      telegramUser: req.telegramUser,
    },
  });
});
