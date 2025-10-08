import { useState, useEffect } from "react";
import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList";

export default function App() {
  const [expenses, setExpenses] = useState([]);

  // Load from localStorage 
  useEffect(() => {
    const storedExpenses = JSON.parse(localStorage.getItem("expenses"));
    if (storedExpenses) setExpenses(storedExpenses);
  }, []);

  // Save to localStorage 
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  function addExpense(newExpense) {
    setExpenses((prev) => [...prev, { id: Date.now(), ...newExpense }]);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6">
      <h1  className="text-3xl font-bold text-center text-blue-600 mb-6">Expense Tracker</h1>
      <ExpenseForm onAddExpense={addExpense} />
       <hr className="my-4 border-blue-200" />
      <ExpenseList items={expenses} />
      </div>
    </div>
  );
}
