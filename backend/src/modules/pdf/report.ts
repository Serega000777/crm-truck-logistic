type ExpenseItem = {
  date: string;
  vehicle: string | null;
  category: string;
  amount: number;
};

type VehicleSection = {
  vehicle: string | null;
  trips: number;
  revenue: number;
  paid: number;
  unpaid: number;
  expenses?: number;
  balance?: number;
};

export function buildHtmlReport(input: {
  serviceName: string;
  periodLabel: string;
  vehicleLabel: string;
  trips: number;
  revenue: number;
  expenses: number;
  paid: number;
  unpaid: number;
  netProfit: number;
  balance: number;
  vehicleSections?: VehicleSection[];
  expenseItems: ExpenseItem[];
}) {
  const expenseRows = input.expenseItems.length
    ? input.expenseItems
        .map(
          (item) => `
            <tr>
              <td>${item.date}</td>
              <td>${item.vehicle ?? '-'}</td>
              <td>${item.category}</td>
              <td>${item.amount}</td>
            </tr>
          `,
        )
        .join('')
    : '<tr><td colspan="4">Нет расходов за период</td></tr>';

  const vehicleSectionsHtml = input.vehicleSections?.length
    ? `
      <h2>Сводка по машинам</h2>
      ${input.vehicleSections
        .map(
          (section) => `
            <div class="summary vehicle-block">
              <h3>${section.vehicle ?? 'Без машины'}</h3>
              <div class="summary-grid">
                <div class="card"><strong>Ходки:</strong><br/>${section.trips}</div>
                <div class="card"><strong>Выручка:</strong><br/>${section.revenue}</div>
                <div class="card"><strong>Отдано:</strong><br/>${section.paid}</div>
                <div class="card"><strong>Не отдано:</strong><br/>${section.unpaid}</div>
                <div class="card"><strong>Расходы:</strong><br/>${section.expenses ?? 0}</div>
                <div class="card"><strong>Баланс:</strong><br/>${section.balance ?? 0}</div>
              </div>
            </div>
          `,
        )
        .join('')}
    `
    : '';

  return `
    <!doctype html>
    <html lang="ru">
      <head>
        <meta charset="UTF-8" />
        <title>CRM Truck Report</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 24px; color: #111827; }
          h1, h2, h3 { margin: 0 0 12px; }
          .meta, .summary { margin-bottom: 24px; }
          .summary-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
          .card { border: 1px solid #d1d5db; border-radius: 12px; padding: 12px; }
          .vehicle-block { page-break-inside: avoid; }
          .section-divider { margin: 28px 0 14px; border-top: 2px solid #e5e7eb; }
          table { width: 100%; border-collapse: collapse; margin-top: 12px; }
          th, td { border: 1px solid #d1d5db; padding: 8px; text-align: left; }
          th { background: #f3f4f6; }
        </style>
      </head>
      <body>
        <h1>${input.serviceName}</h1>
        <div class="meta">
          <p><strong>Период:</strong> ${input.periodLabel}</p>
          <p><strong>Машина:</strong> ${input.vehicleLabel}</p>
        </div>

        <div class="summary">
          <div class="summary-grid">
            <div class="card"><strong>Ходки:</strong><br/>${input.trips}</div>
            <div class="card"><strong>Выручка:</strong><br/>${input.revenue}</div>
            <div class="card"><strong>Расходы:</strong><br/>${input.expenses}</div>
            <div class="card"><strong>Отдано:</strong><br/>${input.paid}</div>
            <div class="card"><strong>Не отдано:</strong><br/>${input.unpaid}</div>
            <div class="card"><strong>Чистый доход:</strong><br/>${input.netProfit}</div>
            <div class="card"><strong>Баланс:</strong><br/>${input.balance}</div>
          </div>
        </div>

        ${vehicleSectionsHtml}

        <div class="section-divider"></div>
        <h2>Статьи расходов</h2>
        <table>
          <thead>
            <tr>
              <th>Дата</th>
              <th>Машина</th>
              <th>Статья</th>
              <th>Сумма</th>
            </tr>
          </thead>
          <tbody>
            ${expenseRows}
          </tbody>
        </table>
      </body>
    </html>
  `;
}
