import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function TabBar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const tabs = [
    { label: "Expenses", path: "/" },
    { label: "Summary", path: "/summary" },
    { label: "Counter", path: "/counter" },
  ];

  return (
    <div className="grid grid-cols-3 gap-1 bg-emerald-100/80 p-1 rounded-xl">
      {tabs.map((t) => (
        <button
          key={t.path}
          onClick={() => navigate(t.path)}
          className={`py-2 text-xs font-semibold rounded-lg transition-all ${
            pathname === t.path
              ? "bg-white text-emerald-700 shadow-sm"
              : "text-emerald-800/75 hover:text-emerald-900"
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

function ExpenseTab({ expenses, setExpenses }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  function addExpense(e) {
    e.preventDefault();
    if (!title.trim() || Number(amount) <= 0) return setError("Title ar positive amount dao");
    setExpenses([...expenses, { id: Date.now(), title: title.trim(), amount: Number(amount) }]);
    setTitle(""); setAmount(""); setError("");
  }

  const total = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-4 py-3 rounded-xl shadow-sm">
        <span className="text-xs uppercase tracking-wider opacity-90">Total Spent</span>
        <span className="text-xl font-bold">{total} TK</span>
      </div>

      <form onSubmit={addExpense} className="space-y-2.5">
        <Input placeholder="Expense title (e.g. Lunch)" value={title} onChange={(e) => setTitle(e.target.value)} />
        <div className="flex gap-2">
          <Input type="number" placeholder="Amount (TK)" value={amount} onChange={(e) => setAmount(e.target.value)} />
          <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white px-5">Add</Button>
        </div>
        {error && <p className="text-xs text-red-600">{error}</p>}
      </form>

      {expenses.length === 0 ? (
        <p className="text-center text-xs text-slate-400 py-6 border border-dashed rounded-xl">
          No expenses yet. Add one above!
        </p>
      ) : (
        <ul className="space-y-2 max-h-60 overflow-y-auto pr-1">
          {expenses.map((item) => (
            <li
              key={item.id}
              className="flex justify-between items-center bg-slate-50 hover:bg-emerald-50/50 border border-slate-200/80 px-3.5 py-2.5 rounded-xl text-sm transition"
            >
              <div>
                <p className="font-medium text-slate-800">{item.title}</p>
                <p className="text-xs font-semibold text-emerald-600">{item.amount} TK</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="text-red-500 hover:text-red-700 hover:bg-red-50"
                onClick={() => setExpenses(expenses.filter((x) => x.id !== item.id))}
              >
                Delete
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function SummaryTab({ expenses, setExpenses }) {
  const total = expenses.reduce((sum, item) => sum + item.amount, 0);
  const avg = expenses.length ? Math.round(total / expenses.length) : 0;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl">
          <p className="text-[11px] text-emerald-700">Items</p>
          <p className="text-lg font-bold text-emerald-950">{expenses.length}</p>
        </div>
        <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl">
          <p className="text-[11px] text-emerald-700">Total</p>
          <p className="text-lg font-bold text-emerald-950">{total} TK</p>
        </div>
        <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl">
          <p className="text-[11px] text-emerald-700">Average</p>
          <p className="text-lg font-bold text-emerald-950">{avg} TK</p>
        </div>
      </div>

      {expenses.length > 0 && (
        <Button variant="outline" size="sm" className="w-full text-red-600 border-red-200 hover:bg-red-50" onClick={() => setExpenses([])}>
          Clear All Expenses
        </Button>
      )}
    </div>
  );
}

function CounterTab() {
  const [count, setCount] = useState(0);

  return (
    <div className="text-center space-y-4 py-6 bg-gradient-to-b from-emerald-50/80 to-white rounded-xl border border-emerald-200">
      <p className="text-xs font-medium uppercase tracking-wider text-emerald-700">Daily Counter</p>
      <p className="text-5xl font-extrabold text-emerald-950">{count}</p>
      <div className="flex justify-center gap-2 pt-1">
        <Button variant="outline" className="w-12" onClick={() => setCount((c) => Math.max(0, c - 1))}>-1</Button>
        <Button className="bg-emerald-600 hover:bg-emerald-700 text-white px-6" onClick={() => setCount((c) => c + 1)}>+1</Button>
        <Button variant="ghost" className="text-slate-500" onClick={() => setCount(0)}>Reset</Button>
      </div>
    </div>
  );
}

export default function App() {
  const [expenses, setExpenses] = useState(() => JSON.parse(localStorage.getItem("expenses") || "[]"));

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-slate-100 p-6 flex justify-center items-start">
        <Card className="w-full max-w-md border-emerald-200/80 shadow-lg rounded-2xl bg-white/95">
          <CardHeader className="space-y-3 pb-4">
            <div className="text-center">
              <CardTitle className="text-xl font-bold text-emerald-950">Personal Tracker</CardTitle>
              <p className="text-xs text-slate-500 mt-0.5">Expenses, Summary & Daily Counter</p>
            </div>
            <TabBar />
          </CardHeader>
          <CardContent>
            <Routes>
              <Route path="/" element={<ExpenseTab expenses={expenses} setExpenses={setExpenses} />} />
              <Route path="/summary" element={<SummaryTab expenses={expenses} setExpenses={setExpenses} />} />
              <Route path="/counter" element={<CounterTab />} />
            </Routes>
          </CardContent>
        </Card>
      </div>
    </BrowserRouter>
  );
}