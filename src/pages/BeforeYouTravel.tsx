import { useEffect, useState } from 'react';
import { fetchBeforeYouTravelData } from '../services/beforeYouTravelApi';
import type { BeforeYouTravelData } from '../services/beforeYouTravelApi';

export default function BeforeYouTravel() {
  const [data, setData] = useState<BeforeYouTravelData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    fetchBeforeYouTravelData()
      .then((response) => {
        if (isMounted) {
          setData(response);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setError('حدث خطأ أثناء تحميل إرشادات ما قبل السفر.');
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3" dir="rtl">
        <div className="w-10 h-10 border-4 border-teal-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-slate-600 font-medium">جاري تحميل إرشادات قبل السفر...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center px-4" dir="rtl">
        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl text-center">
          {error || 'تعذر عرض البيانات حالياً.'}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12" dir="rtl">
      <div className="mb-10">
        <span className="inline-block bg-teal-50 text-teal-700 text-xs font-semibold px-3 py-1 rounded-full mb-2">
          التحضير للرحلة
        </span>
        <h1 className="text-3xl font-bold text-slate-800 mb-2">{data.heroTitle}</h1>
        <p className="text-slate-600 leading-relaxed">{data.heroSubtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data.items.map((item) => (
          <article
            key={item.id}
            className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
          >
            <span className="text-xs font-semibold text-teal-600">{item.category}</span>
            <h2 className="text-lg font-bold text-slate-800 mt-1 mb-2">{item.title}</h2>
            <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}