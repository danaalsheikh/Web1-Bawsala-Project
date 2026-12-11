import { BrowserRouter } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-slate-50" dir="rtl">
        <Navbar />
        <main className="flex-grow" />
        <Footer />
      </div>
    </BrowserRouter>
  );
}