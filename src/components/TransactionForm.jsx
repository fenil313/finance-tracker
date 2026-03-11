import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTransaction } from '../features/finance/financeSlice';

export default function TransactionForm() {
  const [desc, setDesc] = useState('');
  const [amt, setAmt] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (type) => {
    if (!desc || !amt) return;
    dispatch(addTransaction({ id: Date.now(), desc, amount: parseFloat(amt), type }));
    setDesc(''); 
    setAmt('');
  };

  return (
    <div className="flex flex-col gap-3 p-4 bg-white rounded-lg border shadow-sm">
      <input className="border p-2 rounded" placeholder="Description" value={desc} onChange={(e) => setDesc(e.target.value)} />
      <input className="border p-2 rounded" type="number" placeholder="Amount" value={amt} onChange={(e) => setAmt(e.target.value)} />
      <div className="grid grid-cols-2 gap-2">
        <button className="bg-green-600 text-white py-2 rounded hover:bg-green-700" onClick={() => handleSubmit('income')}>Add Income</button>
        <button className="bg-red-600 text-white py-2 rounded hover:bg-red-700" onClick={() => handleSubmit('expense')}>Add Expense</button>
      </div>
    </div>
  );
}