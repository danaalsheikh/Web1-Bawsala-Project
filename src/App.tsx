import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import Documents from "./pages/Documents";
import Crossings from "./pages/Crossings";
import Canada from "./pages/Canada";
import Netherlands from "./pages/Netherlands";
import China from "./pages/China";
import Turkey from "./pages/Turkey";
import SaudiArabia from "./pages/SaudiArabia";
import BudgetCalculator from "./pages/BudgetCalculator";
import CurrencyConverter from "./pages/CurrencyConverter";
import AboutUs from "./pages/AboutUs";
import Login from "./pages/Login";
import TravelTips from "./pages/TravelTips";
import FAQ from "./pages/FAQ";
import BeforeYouTravel from "./pages/BeforeYouTravel";
import PackingChecklist from "./pages/PackingChecklist";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-slate-50" dir="rtl">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/before-you-travel" element={<BeforeYouTravel />} />
            <Route path="/packing-checklist" element={<PackingChecklist />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/crossings" element={<Crossings />} />
            <Route path="/destinations/canada" element={<Canada />} />
            <Route path="/destinations/netherlands" element={<Netherlands />} />
            <Route path="/destinations/china" element={<China />} />
            <Route path="/destinations/turkey" element={<Turkey />} />
            <Route path="/destinations/saudi-arabia" element={<SaudiArabia />} />
            <Route path="/budget-calculator" element={<BudgetCalculator />} />
            <Route path="/currency-converter" element={<CurrencyConverter />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/login" element={<Login />} />
            <Route path="/travel-tips" element={<TravelTips />} />
            <Route path="/faq" element={<FAQ />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}