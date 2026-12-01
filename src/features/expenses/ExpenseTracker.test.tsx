import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ExpenseTracker } from "./ExpenseTracker";

function setup() {
  let n = 0;
  const user = userEvent.setup();
  const utils = render(
    <ExpenseTracker today="2026-12-01" newId={() => `e${++n}`} />,
  );
  async function addExpense(
    title: string,
    amount: string,
    category = "Food",
    date?: string,
  ) {
    await user.clear(screen.getByLabelText("Title"));
    if (title) await user.type(screen.getByLabelText("Title"), title);
    await user.clear(screen.getByLabelText("Amount"));
    if (amount) await user.type(screen.getByLabelText("Amount"), amount);
    await user.selectOptions(screen.getByLabelText("Category"), category);
    if (date) {
      await user.clear(screen.getByLabelText("Date"));
      await user.type(screen.getByLabelText("Date"), date);
    }
    await user.click(screen.getByRole("button", { name: "Add expense" }));
  }
  return { user, addExpense, ...utils };
}

it("adds expenses and shows totals per category", async () => {
  const { addExpense } = setup();
  await addExpense("Lunch", "300");
  await addExpense("Cab", "100", "Travel");
  expect(
    screen.getByRole("heading", { name: "Total ₹400.00" }),
  ).toBeInTheDocument();
  const list = screen.getByRole("list", { name: "Expenses" });
  expect(within(list).getAllByRole("listitem")).toHaveLength(2);
  expect(screen.getByText("₹300.00 (75%)")).toBeInTheDocument();
});

it("shows validation errors and does not add an invalid expense", async () => {
  const { addExpense } = setup();
  await addExpense("", "abc");
  const alerts = screen.getAllByRole("alert").map((a) => a.textContent);
  expect(alerts).toEqual([
    "Enter what the expense was for",
    "Enter an amount greater than 0 with up to 2 decimals",
  ]);
  expect(screen.getByText("No expenses yet.")).toBeInTheDocument();
});

it("rejects a future date", async () => {
  const { addExpense } = setup();
  await addExpense("Concert", "999", "Other", "2026-12-25");
  expect(screen.getByRole("alert")).toHaveTextContent(
    "Date cannot be in the future",
  );
});

it("deletes an expense and keeps data after reload", async () => {
  const { addExpense, user, unmount } = setup();
  await addExpense("Rent", "15000", "Bills");
  await addExpense("Snacks", "50");
  await user.click(screen.getByRole("button", { name: "Delete Snacks" }));
  unmount();
  render(<ExpenseTracker today="2026-12-01" />);
  expect(screen.getByText("Rent")).toBeInTheDocument();
  expect(screen.queryByText("Snacks")).toBeNull();
});
