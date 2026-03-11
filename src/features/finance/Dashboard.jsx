import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTransaction, deleteTransaction } from './financeSlice';

export default function Dashboard() {
  const { transactions } = useSelector((state) => state.finance);
  const dispatch = useDispatch();
  
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('income'); // 'income' or 'expense'

  // Calculate totals
  const total = transactions.reduce((acc, t) => acc + Number(t.amount), 0);
  const income = transactions.filter(t => t.amount > 0).reduce((acc, t) => acc + Number(t.amount), 0);
  const expense = transactions.filter(t => t.amount < 0).reduce((acc, t) => acc + Math.abs(t.amount), 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text || !amount) return;
    
    // Convert to negative if it's an expense
    const finalAmount = type === 'expense' ? -Math.abs(amount) : Math.abs(amount);
    
    dispatch(addTransaction({ id: Date.now(), text, amount: finalAmount }));
    setText(''); setAmount('');
  };

  return (
    <div className="max-w-md mx-auto p-4 space-y-6">
      {/* 1. MAIN BALANCE BOX */}
      <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-lg">
        <p className="text-slate-400 text-sm">Total Balance</p>
        <h1 className="text-4xl font-bold">${total.toFixed(2)}</h1>
      </div>

      {/* 2. INCOME & EXPENSE BOXES */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-green-100 shadow-sm">
          <p className="text-green-600 text-xs font-bold uppercase">Income</p>
          <p className="text-xl font-bold text-green-700">+${income.toFixed(2)}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-red-100 shadow-sm">
          <p className="text-red-600 text-xs font-bold uppercase">Expenses</p>
          <p className="text-xl font-bold text-red-700">-${expense.toFixed(2)}</p>
        </div>
      </div>

      {/* 3. INPUT FORM */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm space-y-3">
        <input className="w-full bg-gray-50 p-3 rounded-xl outline-none" placeholder="Description" value={text} onChange={(e) => setText(e.target.value)} />
        <div className="flex gap-2">
          <input className="flex-1 bg-gray-50 p-3 rounded-xl outline-none" type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
          <select className="bg-gray-50 p-3 rounded-xl outline-none" onChange={(e) => setType(e.target.value)}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
        <button className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold">Add Transaction</button>
      </form>
    </div>
  );
}