import React from 'react';
import { useSelector } from 'react-redux';
import { selectBalance } from '../features/finance/financeSlice';

export default function BalanceCard() {
  const balance = useSelector(selectBalance);
  return (
    <div className="bg-slate-800 text-white p-6 rounded-lg shadow-lg text-center">
      <h2 className="text-sm uppercase tracking-widest text-slate-400">Total Balance</h2>
      <p className="text-4xl font-bold">${balance.toFixed(2)}</p>
    </div>
  );
}