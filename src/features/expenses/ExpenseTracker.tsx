import { useEffect, useState } from "react";
import { ExpenseForm } from "./ExpenseForm";
import { CategoryTotals } from "./CategoryTotals";
import { formatMoney, sortByDateDesc, type Expense } from "./expenses.logic";
import "./expenses.css";

const KEY = "claude-react-playbook:expenses";

function load(): Expense[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(parsed) ? (parsed as Expense[]) : [];
  } catch {
    return [];
  }
}

export interface ExpenseTrackerProps {
  today?: string;
  newId?: () => string;
}

export function ExpenseTracker({
  today = new Date().toISOString().slice(0, 10),
  newId = () => crypto.randomUUID(),
}: ExpenseTrackerProps) {
  const [expenses, setExpenses] = useState<Expense[]>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(expenses));
    } catch {
      // Storage blocked or full: keep working in memory.
    }
  }, [expenses]);

  return (
    <main className="tracker">
      <h1>Expense tracker</h1>
      <ExpenseForm
        today={today}
        onAdd={(e) => setExpenses((list) => [...list, { ...e, id: newId() }])}
      />
      <CategoryTotals expenses={expenses} />
      <h2>Expenses</h2>
      {expenses.length === 0 ? (
        <p>No expenses yet.</p>
      ) : (
        <ul className="expenses" aria-label="Expenses">
          {sortByDateDesc(expenses).map((e) => (
            <li key={e.id}>
              <span>{e.date}</span>
              <span>{e.title}</span>
              <span>{e.category}</span>
              <span>{formatMoney(e.amountCents)}</span>
              <button
                type="button"
                aria-label={`Delete ${e.title}`}
                onClick={() =>
                  setExpenses((list) => list.filter((x) => x.id !== e.id))
                }
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
