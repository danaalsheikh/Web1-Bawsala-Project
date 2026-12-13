import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

// قيم نموذج Stitch بالدولار للفرد، وليست أسعار حجز مباشرة
interface Destination {
  name: string;
  flight: number;
  stay: number;
  food: number;
  local: number;
}
const destinations: Destination[] = [
  { name: "هولندا · أمستردام", flight: 550, stay: 58, food: 37, local: 24 },
  { name: "الصين · بكين", flight: 780, stay: 42, food: 25, local: 18 },
  { name: "السعودية · الرياض", flight: 420, stay: 65, food: 40, local: 28 },
  { name: "تركيا · إسطنبول", flight: 310, stay: 35, food: 22, local: 15 },
  { name: "كندا · تورونتو", flight: 820, stay: 75, food: 45, local: 30 },
];
const levels = [
  { name: "اقتصادي", detail: "الأساسيات", flight: 0.85, daily: 0.7 },
  { name: "متوسط", detail: "راحة متوازنة", flight: 1, daily: 1 },
  { name: "فاخر", detail: "خدمات مميزة", flight: 1.8, daily: 2.15 },
];
const airports = [
  { name: "تل أبيب (TLV)", fee: 0 },
  { name: "دبي (DXB)", fee: 50 },
  { name: "لندن (LHR)", fee: 90 },
  { name: "نيويورك (JFK)", fee: 160 },
  { name: "سنغافورة (SIN)", fee: 110 },
];

export default function BudgetCalculator() {
  useEffect(() => {
    window.scrollTo(0, 0);
   }, []);
  const [params] = useSearchParams();
  const target = Number(params.get("daily"));
  const [country, setCountry] = useState(0);
  const [level, setLevel] = useState(1);
  const [days, setDays] = useState(10);
  const [origin, setOrigin] = useState(0);
  const dest = destinations[country];
  const tier = levels[level];
  const airport = airports[origin];
  const costs = [
    {
      name: "الطيران والرسوم",
      color: "#006578",
      value: Math.round((dest.flight + airport.fee) * tier.flight),
    },
    {
      name: "السكن",
      color: "#2d6197",
      value: Math.round(dest.stay * days * tier.daily),
    },
    {
      name: "الطعام",
      color: "#2d78bc",
      value: Math.round(dest.food * days * tier.daily),
    },
    {
      name: "التنقل والأنشطة",
      color: "#6fd4ef",
      value: Math.round(dest.local * days * tier.daily),
    },
  ];
  const total =
    costs[0].value + costs[1].value + costs[2].value + costs[3].value;
  const shekels = Math.round((total * 3.7) / 10) * 10;
  function reset() {
    setCountry(0);
    setLevel(1);
    setDays(10);
    setOrigin(0);
  }
  return (
    <>
      <header
        className="bg-cover bg-center pt-12 pb-16"
        style={{
          backgroundImage:
            "linear-gradient(90deg,#edf4fddd,#f7f9fffa),url('/atlas/31.jpg')",
        }}
      >
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-end justify-between gap-6 px-4 md:px-8 lg:px-12">
          <div>
            <p className="mb-4 w-fit rounded-full bg-white px-4 py-2 text-xs font-bold text-[#006578]">
              ◈　أدوات تخطيط السفر
            </p>
            <h1 className="text-[38px] font-bold leading-[46px] md:text-[56px] md:leading-[64px]">
              حاسبة ميزانية
              <br />
              الرحلة
            </h1>
            <p className="mt-4 text-lg text-slate-600">
              قدّر تكلفة سفرك حسب الوجهة والمدة ومستوى الإقامة.
            </p>
          </div>
          <p className="rounded-xl bg-white p-5 text-sm font-bold text-[#006578]">
            ◎　تقدير للفرد　 ·　 دولار واحد = 3.70 شيكل (ثابت)
          </p>
        </div>
      </header>
      <div className="mx-auto grid max-w-[1360px] items-start gap-8 px-4 py-12 md:px-8 lg:grid-cols-12 lg:px-12">
        <section className="space-y-8 rounded-xl bg-white p-5 shadow-md md:p-8 lg:col-span-7">
          <h2 className="flex justify-between font-bold">
            تفاصيل الرحلة{" "}
            <span className="text-sm text-[#006578]">٠١ / ٠٢</span>
          </h2>
          <label className="block font-bold">
            الوجهة
            <select
              className="mt-3 w-full rounded-lg bg-[#edf4fd] p-4 font-normal"
              value={country}
              onChange={(e) => setCountry(Number(e.target.value))}
            >
              {destinations.map((d, i) => (
                <option key={d.name} value={i}>
                  {d.name}
                </option>
              ))}
            </select>
          </label>
          <fieldset>
            <legend className="mb-3 font-bold">مستوى الرحلة</legend>
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              {levels.map((item, i) => (
                <button
                  key={item.name}
                  onClick={() => setLevel(i)}
                  aria-pressed={level === i}
                  className={
                    "cursor-pointer rounded-lg p-2 text-start sm:p-4 " +
                    (level === i
                      ? "bg-[#006578] text-white"
                      : "bg-[#edf4fd] hover:bg-[#dce3ec]")
                  }
                >
                  <span className="block text-lg">
                    {level === i ? "◉" : "○"}
                  </span>
                  <strong>{item.name}</strong>
                  <span className="block text-xs">{item.detail}</span>
                </button>
              ))}
            </div>
          </fieldset>
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label htmlFor="days" className="font-bold">
                مدة الرحلة
              </label>
              <div className="flex items-center gap-4 rounded-lg bg-[#edf4fd] p-2 text-[#006578]">
                <button
                  aria-label="تقليل الأيام"
                  className="size-8 cursor-pointer disabled:opacity-30"
                  disabled={days === 3}
                  onClick={() => setDays(days - 1)}
                >
                  −
                </button>
                <b>{days} يوم</b>
                <button
                  aria-label="زيادة الأيام"
                  className="size-8 cursor-pointer disabled:opacity-30"
                  disabled={days === 60}
                  onClick={() => setDays(days + 1)}
                >
                  +
                </button>
              </div>
            </div>
            <input
              id="days"
              className="mt-5 w-full accent-[#006578]"
              type="range"
              min="3"
              max="60"
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
            />
            <p className="flex justify-between text-xs text-slate-600">
              <span>٣ أيام</span>
              <span>٣٠ يوماً</span>
              <span>٦٠ يوماً</span>
            </p>
          </div>
          <label className="block font-bold">
            مطار المغادرة
            <select
              className="mt-3 w-full rounded-lg bg-[#edf4fd] p-4 font-normal"
              value={origin}
              onChange={(e) => setOrigin(Number(e.target.value))}
            >
              {airports.map((a, i) => (
                <option key={a.name} value={i}>
                  {a.name}
                </option>
              ))}
            </select>
          </label>
          <div className="flex flex-wrap gap-3">
            <button
              className="grow cursor-pointer rounded-lg bg-[#006578] px-6 py-3.5 font-bold text-white hover:bg-[#008097]"
              onClick={() => document.getElementById("result")?.focus()}
            >
              عرض إجمالي الميزانية
            </button>
            <button
              className="cursor-pointer rounded-lg bg-[#e8eff8] px-6 py-3.5"
              onClick={reset}
            >
              إعادة الضبط
            </button>
          </div>
          <p className="text-xs text-slate-600">
            تتحدث النتائج تلقائياً عند تغيير أي اختيار.
          </p>
        </section>
        <div className="space-y-6 lg:col-span-5">
          <section
            id="result"
            tabIndex={-1}
            className="scroll-mt-24 space-y-6 rounded-xl bg-white p-5 shadow-lg focus:outline-[#006578] md:p-8"
          >
            <h2 className="flex justify-between font-bold">
              تقدير التكلفة{" "}
              <span className="text-sm text-[#006578]">● تحديث فوري</span>
            </h2>
            <div
              aria-live="polite"
              className="rounded-xl bg-linear-to-bl from-[#edf4fd] to-[#cde6f3] p-6"
            >
              <p>الإجمالي المتوقع للفرد</p>
              <p
                dir="ltr"
                className="my-2 text-right text-4xl font-bold text-[#006578] lg:text-[44px]"
              >
                $ {total.toLocaleString("en-US")}{" "}
                <small className="text-base">USD</small>
              </p>
              <p>حوالي {shekels.toLocaleString("en-US")} شيكل</p>
              {target >= 10 && target <= 400 && (
                <p className="mt-3 text-sm">
                  هدفك اليومي {target} دولار · المتوسط مع الطيران{" "}
                  {(total / days).toFixed(2)} دولار
                </p>
              )}
            </div>
            <h3 className="font-bold">توزيع المصاريف</h3>
            {costs.map((cost) => (
              <div key={cost.name}>
                <div className="flex justify-between gap-1 text-sm">
                  <b>{cost.name}</b>
                  <span>
                    {cost.value} دولار (
                    {((cost.value / total) * 100).toFixed(1)}%)
                  </span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#edf4fd]">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: (cost.value / total) * 100 + "%",
                      backgroundColor: cost.color,
                    }}
                  />
                </div>
              </div>
            ))}
            <div className="flex h-4 overflow-hidden rounded-full">
              {costs.map((cost) => (
                <div
                  key={cost.name}
                  style={{
                    width: (cost.value / total) * 100 + "%",
                    backgroundColor: cost.color,
                  }}
                />
              ))}
            </div>
            <p className="rounded-lg bg-slate-100 p-4 text-sm leading-6">
              هذه الأرقام أمثلة من التصميم وليست عروض حجز. احتياط الطوارئ غير
              مشمول في الإجمالي.
            </p>
          </section>
          <p className="rounded-lg bg-[#edf4fd] p-4 text-sm">
            متوسط التكلفة اليومية للفرد　
            <strong>{(total / days).toFixed(2)} دولار</strong>
          </p>
        </div>
      </div>
    </>
  );
}
