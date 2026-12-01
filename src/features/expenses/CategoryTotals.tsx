import { formatMoney, totalsByCategory, type Expense } from "./expenses.logic";

export interface CategoryTotalsProps {
  expenses: Expense[];
}

export function CategoryTotals({ expenses }: CategoryTotalsProps) {
  const rows = totalsByCategory(expenses);
  const total = expenses.reduce((s, e) => s + e.amountCents, 0);
  return (
    <section aria-labelledby="totals-title">
      <h2 id="totals-title">Total {formatMoney(total)}</h2>
      <ul className="totals">
        {rows.map((r) => (
          <li key={r.category}>
            <span>{r.category}</span>
            <span
              className="bar"
              style={{ width: `${r.share}%` }}
              aria-hidden="true"
            />
            <span>
              {formatMoney(r.cents)} ({r.share}%)
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
