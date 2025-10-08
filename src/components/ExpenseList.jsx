import ExpenseItem from "./ExpenseItem";

export default function ExpenseList({ items }) {
  if (items.length === 0) {
    return <p className="text-center text-blue-500 font-medium">No expenses found.</p>;
  }

  return (
    <ul  className="space-y-3">
      {items.map((expense) => (
        <ExpenseItem key={expense.id} expense={expense} />
      ))}
    </ul>
  );
}
