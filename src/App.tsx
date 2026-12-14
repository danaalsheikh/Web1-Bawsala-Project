import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import HomePage from './pages/HomePage';
import Netherlands from './pages/Netherlands';
import BudgetCalculator from './pages/BudgetCalculator';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-slate-50" dir="rtl">

        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />

            <Route
              path="/destinations/netherlands"
              element={<Netherlands />}
            />

            <Route
              path="/budget-calculator"
              element={<BudgetCalculator />}
            />
          </Routes>
        </main>

        <Footer />

      </div>
    </BrowserRouter>
  );
}