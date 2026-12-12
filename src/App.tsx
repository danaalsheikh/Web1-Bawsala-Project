import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Documents from "./pages/Documents";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-slate-50" dir="rtl">
        <Navbar />

        <div className="flex-grow">
          <Routes>
            <Route path="/documents" element={<Documents />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
}