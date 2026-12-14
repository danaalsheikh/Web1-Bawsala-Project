import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Turkey from './pages/Turkey';
import BeforeYouTravel from './pages/BeforeYouTravel';
import PackingChecklist from './pages/PackingChecklist';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-slate-50" dir="rtl">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/destinations/turkey" element={<Turkey />} />
            <Route path="/before-you-travel" element={<BeforeYouTravel />} />
            <Route path="/packing-checklist" element={<PackingChecklist />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}