export type PeriodKey = 'day' | 'week' | 'month' | 'halfyear' | 'year' | 'custom';

export function getDateRange(period: PeriodKey, customFrom?: string, customTo?: string) {
  const now = new Date();
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);

  const start = new Date(now);
  start.setHours(0, 0, 0, 0);

  if (period === 'week') {
    const day = start.getDay() || 7;
    start.setDate(start.getDate() - day + 1);
  }

  if (period === 'month') {
    start.setDate(1);
  }

  if (period === 'halfyear') {
    start.setMonth(start.getMonth() - 6);
  }

  if (period === 'year') {
    start.setMonth(0, 1);
  }

  if (period === 'custom') {
    const customStart = customFrom ? new Date(customFrom) : new Date(now);
    const customEnd = customTo ? new Date(customTo) : new Date(now);
    customStart.setHours(0, 0, 0, 0);
    customEnd.setHours(23, 59, 59, 999);
    return { start: customStart, end: customEnd };
  }

  return { start, end };
}
