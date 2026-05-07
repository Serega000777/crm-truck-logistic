export function serializeExpense(expense: {
  id: string;
  expenseDate: Date;
  category: string;
  amount: unknown;
  comment: string | null;
  isDefault?: boolean;
  vehicle?: { id: string; name: string; plate: string | null } | null;
}) {
  return {
    id: expense.id,
    expenseDate: expense.expenseDate.toISOString().slice(0, 10),
    category: expense.category,
    amount: Number(expense.amount),
    comment: expense.comment,
    isDefault: expense.isDefault ?? false,
    vehicle: expense.vehicle
      ? {
          id: expense.vehicle.id,
          name: expense.vehicle.name,
          plate: expense.vehicle.plate,
        }
      : null,
  };
}
