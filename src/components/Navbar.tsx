import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition ${
      isActive
        ? 'bg-ocean text-white'
        : 'text-slate-100 hover:bg-white/10 hover:text-sky'
    }`;

  return (
    <nav className="bg-navy text-white shadow-md sticky top-0 z-50" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* الشعار */}
          <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-wide">
            <span className="text-sky text-2xl">🧭</span>
            <span>بوصلة</span>
          </Link>

          {/* روابط سطح المكتب */}
          <div className="hidden md:flex items-center gap-1">
            <NavLink to="/" className={navLinkClass}>الرئيسية</NavLink>
            <NavLink to="/before-you-travel" className={navLinkClass}>قبل السفر</NavLink>
            <NavLink to="/documents" className={navLinkClass}>الوثائق</NavLink>
            <NavLink to="/crossings" className={navLinkClass}>المعابر</NavLink>

            {/* قائمة الوجهات */}
            <div className="relative group">
              <button className="px-3 py-2 rounded-lg text-sm font-medium text-slate-100 hover:bg-white/10 hover:text-sky flex items-center gap-1">
                <span>الوجهات</span>
                <span className="text-xs">▼</span>
              </button>
              <div className="absolute right-0 mt-1 w-44 bg-white text-navy rounded-xl shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all border border-slate-100">
                <Link to="/destinations/turkey" className="block px-4 py-2 text-sm hover:bg-sky/20">تركيا</Link>
                <Link to="/destinations/saudi-arabia" className="block px-4 py-2 text-sm hover:bg-sky/20">السعودية</Link>
                <Link to="/destinations/netherlands" className="block px-4 py-2 text-sm hover:bg-sky/20">هولندا</Link>
                <Link to="/destinations/canada" className="block px-4 py-2 text-sm hover:bg-sky/20">كندا</Link>
                <Link to="/destinations/china" className="block px-4 py-2 text-sm hover:bg-sky/20">الصين</Link>
              </div>
            </div>

            {/* قائمة أدوات السفر */}
            <div className="relative group">
              <button className="px-3 py-2 rounded-lg text-sm font-medium text-slate-100 hover:bg-white/10 hover:text-sky flex items-center gap-1">
                <span>أدوات السفر</span>
                <span className="text-xs">▼</span>
              </button>
              <div className="absolute right-0 mt-1 w-48 bg-white text-navy rounded-xl shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all border border-slate-100">
                <Link to="/budget-calculator" className="block px-4 py-2 text-sm hover:bg-sky/20">حاسبة الميزانية</Link>
                <Link to="/currency-converter" className="block px-4 py-2 text-sm hover:bg-sky/20">محول العملات</Link>
                <Link to="/packing-checklist" className="block px-4 py-2 text-sm hover:bg-sky/20">قائمة التجهيز</Link>
              </div>
            </div>

            <NavLink to="/travel-tips" className={navLinkClass}>نصائح السفر</NavLink>
            <NavLink to="/faq" className={navLinkClass}>الأسئلة الشائعة</NavLink>
            <NavLink to="/about-us" className={navLinkClass}>من نحن</NavLink>
            <NavLink to="/login" className="bg-ocean text-white px-4 py-2 rounded-lg text-sm font-medium">تسجيل الدخول</NavLink>
          </div>

          {/* زر الموبايل */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-200 hover:bg-white/10"
            aria-label="القائمة"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* قائمة الموبايل */}
      {menuOpen && (
        <div className="md:hidden bg-navy border-t border-white/10 px-4 pt-2 pb-4 space-y-1">
          <Link to="/" onClick={() => setMenuOpen(false)} className="block py-2 text-sm hover:text-sky">الرئيسية</Link>
          <Link to="/before-you-travel" onClick={() => setMenuOpen(false)} className="block py-2 text-sm hover:text-sky">قبل السفر</Link>
          <Link to="/documents" onClick={() => setMenuOpen(false)} className="block py-2 text-sm hover:text-sky">الوثائق</Link>
          <Link to="/crossings" onClick={() => setMenuOpen(false)} className="block py-2 text-sm hover:text-sky">المعابر</Link>
          <div className="pt-2 border-t border-white/10">
            <p className="text-xs text-sky mb-1">الوجهات:</p>
            <div className="grid grid-cols-2 gap-1 pr-2">
              <Link to="/destinations/turkey" onClick={() => setMenuOpen(false)} className="py-1 text-sm">تركيا</Link>
              <Link to="/destinations/saudi-arabia" onClick={() => setMenuOpen(false)} className="py-1 text-sm">السعودية</Link>
              <Link to="/destinations/netherlands" onClick={() => setMenuOpen(false)} className="py-1 text-sm">هولندا</Link>
              <Link to="/destinations/canada" onClick={() => setMenuOpen(false)} className="py-1 text-sm">كندا</Link>
              <Link to="/destinations/china" onClick={() => setMenuOpen(false)} className="py-1 text-sm">الصين</Link>
            </div>
          </div>
          <div className="pt-2 border-t border-white/10">
            <p className="text-xs text-sky mb-1">أدوات السفر:</p>
            <div className="space-y-1 pr-2">
              <Link to="/budget-calculator" onClick={() => setMenuOpen(false)} className="block py-1 text-sm">حاسبة الميزانية</Link>
              <Link to="/currency-converter" onClick={() => setMenuOpen(false)} className="block py-1 text-sm">محول العملات</Link>
              <Link to="/packing-checklist" onClick={() => setMenuOpen(false)} className="block py-1 text-sm">قائمة التجهيز</Link>
            </div>
          </div>
          <div className="pt-2 border-t border-white/10 space-y-1">
            <Link to="/travel-tips" onClick={() => setMenuOpen(false)} className="block py-1 text-sm">نصائح السفر</Link>
            <Link to="/faq" onClick={() => setMenuOpen(false)} className="block py-1 text-sm">الأسئلة الشائعة</Link>
            <Link to="/about-us" onClick={() => setMenuOpen(false)} className="block py-1 text-sm">من نحن</Link>
            <Link to="/login" onClick={() => setMenuOpen(false)} className="block py-1 text-sm">تسجيل الدخول</Link>
          </div>
        </div>
      )}
    </nav>
  );
}