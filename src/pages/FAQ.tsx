import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchFaqData } from '../services/faqApi';
import type { FAQItem } from '../services/faqApi';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function FAQ() {
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useLocalStorage<string>(
    'faq-selected-category',
    'الكل'
  );
  const [openId, setOpenId] = useLocalStorage<string | null>('faq-open-id', 'faq-1');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    fetchFaqData()
      .then((response) => {
        if (isMounted) {
          setFaqs(response);
          setError(null);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setError('تعذر تحميل الأسئلة الشائعة حالياً.');
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const categories = ['الكل', ...Array.from(new Set(faqs.map((f) => f.category)))];

  const filteredFaqs = faqs.filter((item) => {
    const matchesCategory =
      selectedCategory === 'الكل' || item.category === selectedCategory;
    const matchesSearch =
      item.question.includes(searchQuery.trim()) ||
      item.answer.includes(searchQuery.trim());
    return matchesCategory && matchesSearch;
  });

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="bg-slate-50 text-slate-800 py-10 px-4" dir="rtl">
      <div className="max-w-4xl mx-auto space-y-10">
        <section className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-4">
          <p className="text-sm font-semibold text-slate-500">مركز المساعدة</p>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900">الأسئلة الشائعة</h1>
          <p className="text-slate-600 leading-relaxed">
            إجابات واضحة ومباشرة لأكثر الأسئلة تكراراً حول التأشيرات، الميزانية، والأمتعة قبل السفر.
          </p>

          <div className="pt-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن سؤال (مثلاً: جواز السفر، الوزن، البطاقة)..."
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
          <div className="text-center py-12 text-slate-500">جاري تحميل الأسئلة...</div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm">
            {error}
          </div>
        ) : filteredFaqs.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-slate-500">
            لم يتم العثور على أسئلة مطابقة لبحثك.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredFaqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-6 py-4 text-right flex items-center justify-between gap-4 hover:bg-slate-50 transition"
                  >
                    <div className="space-y-1">
                      <span className="text-xs text-slate-500 block">{item.category}</span>
                      <span className="font-bold text-slate-900 text-base">{item.question}</span>
                    </div>
                    <span className="text-xl font-bold text-slate-500 shrink-0">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-2 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <section className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">تحتاج للمزيد من الإرشادات؟</h3>
            <p className="text-sm text-slate-600">تصفح قسم نصائح السفر أو أدوات التخطيط.</p>
          </div>
          <div className="flex gap-3">
            <Link
              to="/travel-tips"
              className="px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition"
            >
              نصائح السفر
            </Link>
            <Link
              to="/budget-calculator"
              className="px-4 py-2 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 text-sm font-medium hover:bg-slate-200 transition"
            >
              حاسبة الميزانية
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}