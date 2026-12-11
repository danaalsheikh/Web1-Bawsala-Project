import { Link } from 'react-router-dom';
export default function Footer() {
  return (
    <footer className="bg-navy text-slate-200 mt-auto border-t border-white/10" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* نبذة */}
          <div>
            <div className="flex items-center gap-2 text-xl font-bold text-white mb-3">
              <span className="text-sky text-2xl">🧭</span>
              <span>بوصلة</span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              دليلك الشامل للتخطيط الذكي للسفر؛ من تجهيز الوثائق وحساب الميزانية وحتى استكشاف وجهتك القادمة بكل ثقة.
            </p>
          </div>

          {/* روابط سريعة */}
          <div>
            <h3 className="text-white font-semibold mb-3">روابط سريعة</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/before-you-travel" className="hover:text-sky transition">قبل السفر</Link></li>
              <li><Link to="/documents" className="hover:text-sky transition">الوثائق المطلوبة</Link></li>
              <li><Link to="/budget-calculator" className="hover:text-sky transition">حاسبة الميزانية</Link></li>
              <li><Link to="/packing-checklist" className="hover:text-sky transition">قائمة التجهيز</Link></li>
            </ul>
          </div>

          {/* الدعم والمعلومات */}
          <div>
            <h3 className="text-white font-semibold mb-3">المساعدة</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/travel-tips" className="hover:text-sky transition">نصائح السفر</Link></li>
              <li><Link to="/faq" className="hover:text-sky transition">الأسئلة الشائعة</Link></li>
              <li><Link to="/about-us" className="hover:text-sky transition">من نحن</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} منصة بوصلة — جميع الحقوق محفوظة
        </div>
      </div>
    </footer>
  );
}