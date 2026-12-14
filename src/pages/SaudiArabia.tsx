import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchSaudiData } from '../services/saudiApi';
import type { SaudiDestination } from '../services/saudiApi';
import { useLocalStorage } from '../hooks/useLocalStorage';

const quickFacts = [
  { label: 'العاصمة', value: 'الرياض' },
  { label: 'العملة', value: 'ريال سعودي (SAR)' },
  { label: 'اللغة الرسمية', value: 'العربية' },
  { label: 'أفضل فترة للسفر', value: 'أكتوبر – مارس' },
];

const destinationImages: Record<string, string> = {
  الرياض: '/images/saudi/riyadh.jpg',
  جدة: '/images/saudi/jeddah.jpg',
  العلا: '/images/saudi/alula.jpg',
  العُلا: '/images/saudi/alula.jpg',
};

function getDestinationImage(name: string): string {
  return destinationImages[name.trim()] ?? '/images/saudi/hero-saudi.jpg';
}

export default function SaudiArabia() {
  const [destinations, setDestinations] = useState<SaudiDestination[]>([]);
  const [selectedRegion, setSelectedRegion] = useLocalStorage<string>(
    'saudi-selected-region',
    'الكل'
  );
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    fetchSaudiData()
      .then((response) => {
        if (isMounted) {
          setDestinations(response);
          setError(null);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setError('تعذر تحميل بيانات الوجهات في السعودية.');
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const regions = ['الكل', ...destinations.map((d) => d.name)];

  const filteredDestinations =
    selectedRegion === 'الكل'
      ? destinations
      : destinations.filter((d) => d.name === selectedRegion);

  return (
    <div className="bg-slate-50 text-slate-800 py-10 px-4" dir="rtl">
      <div className="max-w-6xl mx-auto space-y-12">
        <section className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
          <img
            src="/images/saudi/hero-saudi.jpg"
            alt="المملكة العربية السعودية"
            className="w-full h-56 md:h-72 object-cover"
          />

          <div className="p-8 space-y-6">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-slate-500">الوجهات السياحية</p>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
                المملكة العربية السعودية
              </h1>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                دليل مختصر للتعرف على أبرز المدن والمناطق في السعودية وأهم المعلومات الأساسية التي تساعد المسافر في تنظيم رحلته.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
              {quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="bg-slate-50 border border-slate-200/80 rounded-xl p-4"
                >
                  <p className="text-xs text-slate-500">{fact.label}</p>
                  <p className="text-base font-bold text-slate-900 mt-1">{fact.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h2 className="text-2xl font-bold text-slate-900">أبرز المدن والوجهات</h2>

            <div className="flex flex-wrap gap-2">
              {regions.map((regionName) => (
                <button
                  key={regionName}
                  type="button"
                  onClick={() => setSelectedRegion(regionName)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium border transition ${
                    selectedRegion === regionName
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {regionName}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12 text-slate-500">جاري تحميل الوجهات...</div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm">
              {error}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {filteredDestinations.map((dest) => (
                <div
                  key={dest.id}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm flex flex-col justify-between"
                >
                  <img
                    src={getDestinationImage(dest.name)}
                    alt={dest.name}
                    className="w-full h-48 object-cover"
                  />

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md font-medium">
                          {dest.region}
                        </span>
                        <span>الأنسب: {dest.bestSeason}</span>
                      </div>

                      <h3 className="text-xl font-bold text-slate-900">{dest.name}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{dest.summary}</p>
                    </div>

                    <div className="pt-3 border-t border-slate-100">
                      <p className="text-xs font-semibold text-slate-500 mb-2">أبرز المعالم:</p>
                      <div className="flex flex-wrap gap-2">
                        {dest.highlights.map((spot) => (
                          <span
                            key={spot}
                            className="text-xs bg-slate-50 border border-slate-200 text-slate-700 px-2.5 py-1 rounded-md"
                          >
                            {spot}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">استكمل التخطيط لرحلتك</h3>
            <p className="text-sm text-slate-600">
              تصفح نصائح السفر أو الأسئلة الشائعة لمزيد من التفاصيل العملية.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/travel-tips"
              className="px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition"
            >
              نصائح السفر
            </Link>
            <Link
              to="/faq"
              className="px-4 py-2 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 text-sm font-medium hover:bg-slate-200 transition"
            >
              الأسئلة الشائعة
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}