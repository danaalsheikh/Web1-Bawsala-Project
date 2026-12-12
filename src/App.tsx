import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Documents from "./pages/Documents";
import Crossings from "./pages/Crossings";
import Canada from "./pages/Canada";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-slate-50" dir="rtl">

        <Navbar />

        <div className="flex-grow">
          <Routes>
            <Route path="/documents" element={<Documents />} />
            <Route path="/crossings" element={<Crossings />} />
            <Route path="/destinations/canada" element={<Canada />} />
          </Routes>
        </div>

        <Footer />

      </div>
    </BrowserRouter>
  );
}