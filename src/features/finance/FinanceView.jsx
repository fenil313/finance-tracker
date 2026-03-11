import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setBudget, addTransaction, selectBalance, selectTransactions, selectBudget } from './financeSlice';

export default function FinanceView() {
  const dispatch = useDispatch();
  const balance = useSelector(selectBalance);
  const transactions = useSelector(selectTransactions);
  const budget = useSelector(selectBudget);

  const [desc, setDesc] = useState('');
  const [amt, setAmt] = useState('');

  const handleAdd = (type) => {
    dispatch(addTransaction({ id: Date.now(), desc, amount: parseFloat(amt), type }));
    setDesc(''); setAmt('');
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded-xl shadow-md space-y-4">
      <h1 className="text-2xl font-bold">Balance: ${balance.toFixed(2)}</h1>
      
      <input type="number" placeholder="Set Budget" onChange={(e) => dispatch(setBudget(e.target.value))} className="border p-2 w-full" />
      
      <input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Description" className="border p-2 w-full" />
      <input type="number" value={amt} onChange={(e) => setAmt(e.target.value)} placeholder="Amount" className="border p-2 w-full" />
      
      <div className="flex gap-2">
        <button onClick={() => handleAdd('income')} className="bg-green-500 text-white p-2 rounded w-full">+ Income</button>
        <button onClick={() => handleAdd('expense')} className="bg-red-500 text-white p-2 rounded w-full">- Expense</button>
      </div>

      <ul>
        {transactions.map(t => (
          <li key={t.id} className={`flex justify-between ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
            {t.desc} <span>{t.type === 'income' ? '+' : '-'}${t.amount}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}