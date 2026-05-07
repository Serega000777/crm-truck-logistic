import { Router } from 'express';
import { asyncHandler } from '../lib/http.js';
import { generatePdfFromHtml } from '../modules/pdf/generate-pdf.js';
import { buildHtmlReport } from '../modules/pdf/report.js';
import { summaryService } from '../modules/summary/service.js';

export const reportRouter = Router();

reportRouter.get(
  '/pdf',
  asyncHandler(async (req, res) => {
    const period = String(req.query.period ?? 'month') as
      | 'day'
      | 'week'
      | 'month'
      | 'halfyear'
      | 'year'
      | 'custom';

    const vehicleId = req.query.vehicleId ? String(req.query.vehicleId) : undefined;
    const from = req.query.from ? String(req.query.from) : undefined;
    const to = req.query.to ? String(req.query.to) : undefined;

    const analytics = await summaryService.getAnalytics({ period, vehicleId, from, to });

    const html = buildHtmlReport({
      serviceName: 'CRM Truck Report',
      periodLabel: `${analytics.from} — ${analytics.to}`,
      vehicleLabel: vehicleId ?? 'Все авто',
      trips: analytics.trips,
      revenue: analytics.revenue,
      expenses: analytics.expenses,
      paid: analytics.paid,
      unpaid: analytics.unpaid,
      netProfit: analytics.netProfit,
      balance: analytics.balance,
      vehicleSections: analytics.vehicleSections,
      expenseItems: analytics.expenseItems,
    });

    const pdf = await generatePdfFromHtml(html);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'inline; filename="crm-report.pdf"');
    res.send(pdf);
  }),
);
