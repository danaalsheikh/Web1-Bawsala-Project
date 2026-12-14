import { useEffect, useState } from 'react';
import { fetchPackingData } from '../services/packingApi';
import type { PackingItem } from '../services/packingApi';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function PackingChecklist() {
  const [items, setItems] = useState<PackingItem[]>([]);
  const [checkedIds, setCheckedIds] = useLocalStorage<number[]>('bawsala-packing-ids', []);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    fetchPackingData()
      .then((response) => {
        if (isMounted) {
          setItems(response);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setError('حدث خطأ أثناء تحميل قائمة التجهيز.');
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const toggleItem = (id: number) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3" dir="rtl">
        <div className="w-10 h-10 border-4 border-teal-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-slate-600 font-medium">جاري تحميل قائمة الأغراض...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center px-4" dir="rtl">
        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl text-center">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12" dir="rtl">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">قائمة تجهيز الحقيبة</h1>
          <p className="text-slate-600 mt-1">
            حدّد الأغراض التي جهّزتها، وسيتم حفظ اختيارك تلقائياً.
          </p>
        </div>
        <span className="bg-teal-50 text-teal-800 text-sm font-semibold px-4 py-2 rounded-xl">
          تم تجهيز {checkedIds.length} من {items.length}
        </span>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm divide-y divide-slate-100">
        {items.map((item) => {
          const isChecked = checkedIds.includes(item.id);
          return (
            <label
              key={item.id}
              className="flex items-center justify-between gap-4 p-4 cursor-pointer hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleItem(item.id)}
                  className="w-4 h-4 accent-teal-600 rounded"
                />
                <span
                  className={`text-sm md:text-base font-medium ${
                    isChecked ? 'line-through text-slate-400' : 'text-slate-800'
                  }`}
                >
                  {item.label}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {item.essential && (
                  <span className="text-xs bg-amber-50 text-amber-700 px-2.5 py-0.5 rounded-full font-medium">
                    ضروري
                  </span>
                )}
                <span className="text-xs text-slate-500">{item.category}</span>
              </div>
            </label>
          );
        })}
      </div>
    </div>
  );
}