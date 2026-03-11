// components/Balance.jsx
import { useSelector } from 'react-redux';

const Balance = () => {
  const { transactions } = useSelector((state) => state.finance);

  const total = transactions.reduce((acc, item) => acc + parseFloat(item.amount), 0);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md text-center">
      <h2 className="text-gray-500 uppercase tracking-wide text-sm">Total Balance</h2>
      <p className={`text-4xl font-bold ${total >= 0 ? 'text-green-600' : 'text-red-600'}`}>
        ${total.toFixed(2)}
      </p>
    </div>
  );
};

export default Balance;