import { Router } from 'express';
import { asyncHandler } from '../lib/http.js';
import { periodPlanSchema } from '../lib/validation.js';
import { plansService } from '../modules/plans/service.js';

export const plansRouter = Router();

plansRouter.post(
  '/',
  asyncHandler(async (req, res) => {
    const input = periodPlanSchema.parse(req.body);
    const item = await plansService.upsert(input);
    res.json({ ok: true, item });
  }),
);
