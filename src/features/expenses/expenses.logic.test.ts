import {
  formatMoney,
  parseAmount,
  sortByDateDesc,
  totalsByCategory,
  validateDraft,
  type Expense,
} from "./expenses.logic";

describe("parseAmount", () => {
  it.each([
    ["12", 1200],
    ["12.5", 1250],
    ["12.05", 1205],
    ["1,250.75", 125075],
  ])("parses %s to %i cents", (input, cents) =>
    expect(parseAmount(input)).toBe(cents),
  );

  it.each(["", "0", "-5", "abc", "1.234", "1."])("rejects %j", (input) =>
    expect(parseAmount(input)).toBeNull(),
  );
});

it("formatMoney formats cents as INR", () => {
  expect(formatMoney(125075)).toBe("₹1,250.75");
});

describe("validateDraft", () => {
  const ok = {
    title: "Lunch",
    amount: "250",
    category: "Food" as const,
    date: "2026-11-30",
  };
  it("accepts a valid draft", () =>
    expect(validateDraft(ok, "2026-12-01")).toEqual({}));
  it("flags missing title, bad amount and future date", () => {
    const e = validateDraft(
      { ...ok, title: " ", amount: "x", date: "2026-12-05" },
      "2026-12-01",
    );
    expect(Object.keys(e).sort()).toEqual(["amount", "date", "title"]);
  });
});

describe("totalsByCategory", () => {
  const ex = (
    id: string,
    cents: number,
    category: Expense["category"],
    date = "2026-11-01",
  ): Expense => ({ id, title: id, amountCents: cents, category, date });
  it("groups, sorts by amount and computes share", () => {
    const rows = totalsByCategory([
      ex("a", 3000, "Food"),
      ex("b", 1000, "Travel"),
      ex("c", 1000, "Food"),
    ]);
    expect(rows).toEqual([
      { category: "Food", cents: 4000, share: 80 },
      { category: "Travel", cents: 1000, share: 20 },
    ]);
  });
  it("returns nothing for no expenses", () =>
    expect(totalsByCategory([])).toEqual([]));
  it("sortByDateDesc puts newest first", () => {
    expect(
      sortByDateDesc([
        ex("old", 1, "Food", "2026-01-01"),
        ex("new", 1, "Food", "2026-06-01"),
      ]).map((e) => e.id),
    ).toEqual(["new", "old"]);
  });
});
