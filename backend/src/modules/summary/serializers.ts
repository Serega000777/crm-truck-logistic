export function buildAnalytics(params: {
  vehiclesCount: number;
  trips: Array<{ amount: unknown; moneyStatus: 'PAID' | 'UNPAID'; vehicleId?: string | null; vehicle?: { name: string } | null }>;
  expenses: Array<{ amount: unknown; category: string; expenseDate: Date; vehicleId?: string | null; vehicle?: { name: string } | null }>;
  period: string;
  vehicleId?: string;
  from: Date;
  to: Date;
}) {
  const revenue = params.trips.reduce((sum, trip) => sum + Number(trip.amount), 0);
  const paid = params.trips
    .filter((trip) => trip.moneyStatus === 'PAID')
    .reduce((sum, trip) => sum + Number(trip.amount), 0);
  const unpaid = params.trips
    .filter((trip) => trip.moneyStatus === 'UNPAID')
    .reduce((sum, trip) => sum + Number(trip.amount), 0);
  const expenseTotal = params.expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);
  const netProfit = paid - expenseTotal;
  const balance = paid - expenseTotal;

  const groupedExpenses = params.expenses.reduce<Record<string, number>>((acc, expense) => {
    const key = expense.vehicleId ?? expense.vehicle?.name ?? 'unknown';
    acc[key] = (acc[key] ?? 0) + Number(expense.amount);
    return acc;
  }, {});

  const groupedTrips = params.trips.reduce<Record<string, { vehicle: string | null; trips: number; revenue: number; paid: number; unpaid: number; expenses: number; balance: number }>>((acc, trip) => {
    const key = trip.vehicleId ?? trip.vehicle?.name ?? 'unknown';
    if (!acc[key]) {
      acc[key] = {
        vehicle: trip.vehicle?.name ?? null,
        trips: 0,
        revenue: 0,
        paid: 0,
        unpaid: 0,
        expenses: groupedExpenses[key] ?? 0,
        balance: 0,
      };
    }

    acc[key].trips += 1;
    acc[key].revenue += Number(trip.amount);
    if (trip.moneyStatus === 'PAID') acc[key].paid += Number(trip.amount);
    if (trip.moneyStatus === 'UNPAID') acc[key].unpaid += Number(trip.amount);
    acc[key].balance = acc[key].paid - acc[key].expenses;

    return acc;
  }, {});

  return {
    period: params.period,
    vehicleId: params.vehicleId ?? null,
    from: params.from.toISOString().slice(0, 10),
    to: params.to.toISOString().slice(0, 10),
    vehicles: params.vehiclesCount,
    trips: params.trips.length,
    revenue,
    paid,
    unpaid,
    expenses: expenseTotal,
    netProfit,
    balance,
    plan: 0,
    vehicleSections: Object.values(groupedTrips),
    expenseItems: params.expenses.map((expense) => ({
      date: expense.expenseDate.toISOString().slice(0, 10),
      vehicle: expense.vehicle?.name ?? null,
      category: expense.category,
      amount: Number(expense.amount),
    })),
  };
}
