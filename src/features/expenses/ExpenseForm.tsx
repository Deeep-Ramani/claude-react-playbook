import { useState, type FormEvent } from "react";
import {
  CATEGORIES,
  parseAmount,
  validateDraft,
  type Category,
  type DraftErrors,
  type Expense,
  type ExpenseDraft,
} from "./expenses.logic";

export interface ExpenseFormProps {
  onAdd: (expense: Omit<Expense, "id">) => void;
  today: string;
}

export function ExpenseForm({ onAdd, today }: ExpenseFormProps) {
  const empty: ExpenseDraft = {
    title: "",
    amount: "",
    category: "Food",
    date: today,
  };
  const [draft, setDraft] = useState<ExpenseDraft>(empty);
  const [errors, setErrors] = useState<DraftErrors>({});

  const set = <K extends keyof ExpenseDraft>(key: K, value: ExpenseDraft[K]) =>
    setDraft((d) => ({ ...d, [key]: value }));

  function submit(e: FormEvent) {
    e.preventDefault();
    const found = validateDraft(draft, today);
    setErrors(found);
    if (Object.keys(found).length) return;
    onAdd({
      title: draft.title.trim(),
      amountCents: parseAmount(draft.amount)!,
      category: draft.category,
      date: draft.date,
    });
    setDraft(empty);
  }

  return (
    <form onSubmit={submit} noValidate className="expense-form">
      <label>
        Title
        <input
          value={draft.title}
          onChange={(e) => set("title", e.target.value)}
          aria-invalid={!!errors.title}
        />
      </label>
      {errors.title && <p role="alert">{errors.title}</p>}
      <label>
        Amount
        <input
          inputMode="decimal"
          value={draft.amount}
          onChange={(e) => set("amount", e.target.value)}
          aria-invalid={!!errors.amount}
        />
      </label>
      {errors.amount && <p role="alert">{errors.amount}</p>}
      <label>
        Category
        <select
          value={draft.category}
          onChange={(e) => set("category", e.target.value as Category)}
        >
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <label>
        Date
        <input
          type="date"
          max={today}
          value={draft.date}
          onChange={(e) => set("date", e.target.value)}
          aria-invalid={!!errors.date}
        />
      </label>
      {errors.date && <p role="alert">{errors.date}</p>}
      <button type="submit">Add expense</button>
    </form>
  );
}
