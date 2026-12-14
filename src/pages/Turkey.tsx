import { useEffect, useState } from 'react';
import { fetchTurkeyData } from '../services/turkeyApi';
import type { TurkeyPageData } from '../services/turkeyApi';
export default function Turkey() {
  const [data, setData] = useState<TurkeyPageData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    fetchTurkeyData()
      .then((response) => {
        if (isMounted) {
          setData(response);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setError('حدث خطأ أثناء تحميل بيانات الوجهة. يرجى المحاولة مرة أخرى.');
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4" dir="rtl">
        <div className="w-12 h-12 border-4 border-teal-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-slate-600 font-medium">جاري تحميل دليل تركيا...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4" dir="rtl">
        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl text-center">
          {error || 'تعذر عرض البيانات حالياً.'}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-16" dir="rtl">
      {/* Hero Banner */}
      <section className="relative h-[420px] md:h-[480px] w-full overflow-hidden">
        <img
          src={data.hero.image}
          alt="إطلالة بانورامية على مدينة إسطنبول في تركيا"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/45 to-transparent flex items-end">
          <div className="max-w-6xl mx-auto w-full px-6 pb-12 text-white">
            <span className="inline-block bg-teal-600/90 text-xs md:text-sm font-semibold px-3 py-1 rounded-full mb-3">
              دليل الوجهات السياحية • بوصلة
            </span>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-3">
              {data.hero.title}
            </h1>
            <p className="text-slate-200 text-base md:text-lg max-w-2xl leading-relaxed">
              {data.hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Top Destinations Section */}
      <section className="max-w-6xl mx-auto px-6 mt-14">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
            أبرز الوجهات والمدن في تركيا
          </h2>
          <p className="text-slate-600 mt-2">
            اخترنا لك أجمل 4 محطات سياحية تجمع بين التاريخ، الطبيعة، والاستجمام.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {data.destinations.map((place) => (
            <article
              key={place.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300 flex flex-col"
            >
              <div className="relative h-60 w-full overflow-hidden">
                <img
                  src={place.image}
                  alt={place.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm text-teal-800 text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                  أفضل وقت: {place.bestTime}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-teal-600">
                    {place.subtitle}
                  </span>
                  <h3 className="text-xl font-bold text-slate-800 mt-1 mb-2">
                    {place.name}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {place.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Quick Travel Tips Section */}
      <section className="max-w-6xl mx-auto px-6 mt-16">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            نصائح سريعة قبل رحلتك إلى تركيا
          </h2>
          <p className="text-slate-600 text-sm mb-6">
            معلومات عملية تساعدك على التحضير لرحلة سلسة ومريحة.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {data.tips.map((tip) => (
              <div
                key={tip.id}
                className="p-4 rounded-xl bg-slate-50 border border-slate-100"
              >
                <h3 className="font-bold text-teal-800 text-base mb-1">
                  {tip.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {tip.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}