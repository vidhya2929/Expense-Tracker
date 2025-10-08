export default function ExpenseItem({ expense }) {
  return (
    <li className="flex justify-between items-center bg-blue-50 border border-blue-200 p-3 rounded-lg shadow-sm hover:bg-blue-100 transition">
      <div>
        <h3 className="text-lg font-semibold text-blue-700">{expense.name}</h3>
        <p className="text-sm text-blue-500">{expense.date}</p>
      </div>
      <span className="text-blue-800 font-bold">₹{expense.amount}</span>
    </li>
  );
}
