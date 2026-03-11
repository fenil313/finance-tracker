import { useDispatch, useSelector } from 'react-redux';
import { deleteTransaction, selectTransactions } from '../features/finance/financeSlice';

export default function TransactionList() {
  const transactions = useSelector(selectTransactions);
  const dispatch = useDispatch();

  return (
    <ul className="space-y-2">
      {transactions.map(t => (
        <li key={t.id} className="flex justify-between items-center bg-white p-3 rounded shadow-sm border">
          <span className="font-semibold">{t.desc}</span>
          <div className="flex items-center gap-4">
            <span className={t.type === 'income' ? 'text-green-600' : 'text-red-600'}>
              {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
            </span>
            <button 
              onClick={() => dispatch(deleteTransaction(t.id))}
              className="text-gray-400 hover:text-red-500 font-bold"
            >✕</button>
          </div>
        </li>
      ))}
    </ul>
  );
}