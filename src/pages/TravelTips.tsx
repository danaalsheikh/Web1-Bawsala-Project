import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchTravelTipsData } from '../services/travelTipsApi';
import type { TravelTip } from '../services/travelTipsApi';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function TravelTips() {
  const [tips, setTips] = useState<TravelTip[]>([]);
  const [selectedCategory, setSelectedCategory] = useLocalStorage<string>(
    'travel-tips-category',
    'الكل'
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    fetchTravelTipsData()
      .then((response) => {
        if (isMounted) {
          setTips(response);
          setError(null);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setError('تعذر تحميل نصائح السفر حالياً.');
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const categories = ['الكل', ...Array.from(new Set(tips.map((t) => t.category)))];

  const filteredTips = tips.filter((tip) => {
    const matchesCategory =
      selectedCategory === 'الكل' || tip.category === selectedCategory;
    const matchesSearch =
      tip.title.includes(searchQuery.trim()) ||
      tip.description.includes(searchQuery.trim());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-slate-50 text-slate-800 py-10 px-4" dir="rtl">
      <div className="max-w-6xl mx-auto space-y-10">
        <section className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-4">
          <p className="text-sm font-semibold text-slate-500">إرشادات المسافر</p>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900">نصائح السفر</h1>
          <p className="text-slate-600 max-w-3xl leading-relaxed">
            مجموعة نصائح عملية تساعدك على التخطيط المسبق، توفير الميزانية، وتجنب العقبات الشائعة قبل وأثناء السفر.
          </p>

          <div className="pt-2 max-w-md">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث في النصائح (مثلاً: الحقيبة، المطار، الميزانية)..."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white"
            />
          </div>
        </section>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium border transition ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-12 text-slate-500">جاري تحميل النصائح...</div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm">
            {error}
          </div>
        ) : filteredTips.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-slate-500">
            لا توجد نصائح مطابقة لبحثك الحالي.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTips.map((tip) => (
              <div
                key={tip.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md font-medium">
                      {tip.category}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-md font-medium ${
                        tip.importance === 'أساسي'
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'bg-slate-50 text-slate-600 border border-slate-200'
                      }`}
                    >
                      {tip.importance}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-slate-900">{tip.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{tip.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <section className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">هل لديك استفسار محدد؟</h3>
            <p className="text-sm text-slate-600">
              اطّلع على إجابات أكثر الأسئلة شيوعاً بين المسافرين.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              to="/faq"
              className="px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition"
            >
              الأسئلة الشائعة
            </Link>
            <Link
              to="/packing-checklist"
              className="px-4 py-2 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 text-sm font-medium hover:bg-slate-200 transition"
            >
              قائمة التجهيز
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}