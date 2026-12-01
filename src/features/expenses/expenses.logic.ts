export const CATEGORIES = [
  "Food",
  "Travel",
  "Bills",
  "Shopping",
  "Other",
] as const;
export type Category = (typeof CATEGORIES)[number];

export interface Expense {
  id: string;
  title: string;
  amountCents: number;
  category: Category;
  date: string; // YYYY-MM-DD
}

export interface ExpenseDraft {
  title: string;
  amount: string;
  category: Category;
  date: string;
}

/** "12.5" -> 1250. Returns null for anything that is not a positive amount with max 2 decimals. */
export function parseAmount(input: string): number | null {
  const value = input.trim().replace(/,/g, "");
  if (!/^\d+(\.\d{1,2})?$/.test(value)) return null;
  const [whole, frac = ""] = value.split(".");
  const cents = Number(whole) * 100 + Number(frac.padEnd(2, "0"));
  return cents > 0 ? cents : null;
}

export function formatMoney(cents: number, currency = "INR"): string {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency }).format(
    cents / 100,
  );
}

export type DraftErrors = Partial<Record<keyof ExpenseDraft, string>>;

export function validateDraft(d: ExpenseDraft, today: string): DraftErrors {
  const errors: DraftErrors = {};
  if (!d.title.trim()) errors.title = "Enter what the expense was for";
  if (parseAmount(d.amount) === null)
    errors.amount = "Enter an amount greater than 0 with up to 2 decimals";
  if (!d.date) errors.date = "Pick a date";
  else if (d.date > today) errors.date = "Date cannot be in the future";
  return errors;
}

export function totalsByCategory(
  expenses: Expense[],
): { category: Category; cents: number; share: number }[] {
  const total = expenses.reduce((s, e) => s + e.amountCents, 0);
  return CATEGORIES.map((category) => {
    const cents = expenses
      .filter((e) => e.category === category)
      .reduce((s, e) => s + e.amountCents, 0);
    return {
      category,
      cents,
      share: total ? Math.round((cents / total) * 100) : 0,
    };
  })
    .filter((r) => r.cents > 0)
    .sort((a, b) => b.cents - a.cents);
}

export function sortByDateDesc(expenses: Expense[]): Expense[] {
  return [...expenses].sort((a, b) =>
    a.date === b.date ? 0 : a.date < b.date ? 1 : -1,
  );
}
