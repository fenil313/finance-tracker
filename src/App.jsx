import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Dashboard from './features/finance/Dashboard';
import BalanceSheet from './pages/BalanceSheet';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
        {/* Navigation Bar */}
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-2xl mx-auto px-6 py-4 flex gap-8">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `font-bold ${isActive ? 'text-indigo-600' : 'text-gray-500 hover:text-indigo-600'}`
              }
            >
              Dashboard
            </NavLink>
            <NavLink 
              to="/history" 
              className={({ isActive }) => 
                `font-bold ${isActive ? 'text-indigo-600' : 'text-gray-500 hover:text-indigo-600'}`
              }
            >
              Balance Sheet
            </NavLink>
          </div>
        </nav>

        {/* Main Content Area */}
        <main className="py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/history" element={<BalanceSheet />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;