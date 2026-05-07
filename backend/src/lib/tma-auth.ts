import { validate } from '@tma.js/init-data-node';
import type { Request, Response, NextFunction } from 'express';

type AuthenticatedTelegramUser = {
  id: number;
  username?: string;
  firstName?: string;
  lastName?: string;
};

declare global {
  namespace Express {
    interface Request {
      telegramUser?: AuthenticatedTelegramUser;
    }
  }
}

function parseTelegramUser(initDataRaw: string): AuthenticatedTelegramUser | null {
  const params = new URLSearchParams(initDataRaw);
  const userRaw = params.get('user');
  if (!userRaw) {
    return null;
  }

  const user = JSON.parse(userRaw) as {
    id: number;
    username?: string;
    first_name?: string;
    last_name?: string;
  };

  return {
    id: user.id,
    username: user.username,
    firstName: user.first_name,
    lastName: user.last_name,
  };
}

export function requireTelegramAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  const botToken = process.env.TELEGRAM_BOT_TOKEN;

  if (!authHeader || !authHeader.startsWith('tma ')) {
    return res.status(401).json({ ok: false, error: 'missing_tma_auth' });
  }

  if (!botToken) {
    return res.status(500).json({ ok: false, error: 'missing_bot_token' });
  }

  const initDataRaw = authHeader.slice(4).trim();

  try {
    validate(initDataRaw, botToken);
    const telegramUser = parseTelegramUser(initDataRaw);

    if (!telegramUser) {
      return res.status(401).json({ ok: false, error: 'missing_telegram_user' });
    }

    req.telegramUser = telegramUser;
    return next();
  } catch {
    return res.status(401).json({ ok: false, error: 'invalid_tma_auth' });
  }
}
