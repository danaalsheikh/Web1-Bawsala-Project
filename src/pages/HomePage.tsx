import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useState } from "react";

const steps = [
  {
    title: "قبل السفر",
    text: "رتّب الحجوزات وجهّز حقيبتك خطوة بخطوة.",
    url: "/before-you-travel",
    image: 12,
  },
  {
    title: "الوثائق المطلوبة",
    text: "راجع جواز السفر والتأشيرة ومستندات الرحلة.",
    url: "/documents",
    image: 13,
  },
  {
    title: "المعابر والحدود",
    text: "تعرّف على المسارات المتاحة وخطّط لوقت المغادرة.",
    url: "/crossings",
    image: 14,
  },
];

interface Country {
  name: string;
  area: string;
  image: number;
  path: string;
  text: string;
}

const countries: Country[] = [
  {
    name: "هولندا",
    area: "أوروبا",
    image: 15,
    path: "netherlands",
    text: "جولة بين قنوات أمستردام وعمارة روتردام الحديثة. استكشف خيارات التنقل والأماكن التي تستحق الزيارة.",
  },
  {
    name: "الصين",
    area: "شرق آسيا",
    image: 16,
    path: "china",
    text: "استكشف سور الصين ومعالم بكين التاريخية.",
  },
  {
    name: "السعودية",
    area: "الشرق الأوسط",
    image: 17,
    path: "saudi-arabia",
    text: "استكشف جبال العلا ومعالمها التاريخية.",
  },
  {
    name: "تركيا",
    area: "أوروبا وآسيا",
    image: 18,
    path: "turkey",
    text: "من أزقة إسطنبول إلى ضفاف البوسفور.",
  },
  {
    name: "كندا",
    area: "أمريكا الشمالية",
    image: 19,
    path: "canada",
    text: "رحلة بين البحيرات والجبال والغابات.",
  },
];

const questions = [
  {
    q: "كيف أقدّر تكلفة رحلتي؟",
    a: "أدخل عدد المسافرين والأيام وتكلفة السكن والطعام والتنقل في حاسبة الميزانية.",
  },
  {
    q: "وين بلاقي دليل هولندا؟",
    a: "اضغط على بطاقة هولندا في قسم الوجهات المميزة واختر المدينة التي تهمك.",
  },
  {
    q: "كيف أتأكد من متطلبات الدخول؟",
    a: "راجع موقع سفارة وجهتك حسب جنسيتك ونوع جواز سفرك قبل الحجز.",
  },
];

export default function HomePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const [daily, setDaily] = useState(120);
  const [amount, setAmount] = useState("100");
  const [rate, setRate] = useState("");

  return (
    <>
      {/* الصورة الرئيسية */}
      <section
        className="bg-slate-900 bg-cover bg-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(transparent 55%,#f7f9ff),linear-gradient(to left,#061932ed 5%,#091f3a99 45%,#091f3810),url('/atlas/11.jpg')",
        }}
      >
        <div className="mx-auto max-w-[1360px] px-4 md:px-8 lg:px-12 pt-12 pb-16">
          <p className="text-sm font-bold text-cyan-200">
            ◈　بوصلة　 /　 دليل المسافر
          </p>
          <h1 className="mt-5 text-[38px] font-bold leading-[46px] md:text-[56px] md:leading-[64px]">
            بوصلتك لكل رحلة
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-8 text-slate-100">
            من تجهيز وثائقك واختيار المعبر إلى حساب ميزانيتك، خطّط لكل خطوة من
            رحلتك في مكان واحد.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 font-bold">
            <a
              className="rounded-xl bg-[#006578] px-6 py-3.5 hover:bg-blue-700"
              href="#prepare"
            >
              ابدأ التحضير ↓
            </a>
            <Link
              className="rounded-xl bg-white px-6 py-3.5 text-navy hover:bg-sky-50"
              to="/crossings"
            >
              استكشف المعابر ←
            </Link>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-4 rounded-2xl border border-[#0f4c8114] bg-white/85 p-5 md:p-6 backdrop-blur shadow-lg shadow-slate-200/60 md:grid-cols-4">
            {[
              "٥ وجهات مميزة",
              "دليل المعابر",
              "٣ أدوات للسفر",
              "نصائح وتوصيات",
            ].map((item, i) => (
              <a
                key={item}
                href={["#countries", "/crossings", "#tools", "#tips"][i]}
                className="flex items-center gap-3 font-bold text-navy hover:underline"
              >
                <span className="text-sm text-cyan-700">0{i + 1}</span>
                {item}
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1360px] px-4 md:px-8 lg:px-12">
        <p className="-mt-4 relative mb-12 rounded-xl border border-sky-100 bg-sky-50 p-5 text-sm text-navy">
          ⓘ　راجع متطلبات الدخول لدى الجهات الرسمية لوجهتك قبل الحجز.
        </p>

        <section id="prepare" className="scroll-mt-20 py-8">
          <p className="font-bold text-[#006578]">٠١　/　قبل المغادرة</p>
          <h2 className="mt-2 mb-8 text-[28px] md:text-[36px] font-bold">
            جهّز رحلتك
          </h2>
          <div className="grid gap-6 lg:gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <Link
                key={step.url}
                to={step.url}
                className="flex min-h-80 flex-col justify-end rounded-3xl bg-cover bg-center p-6 lg:p-8 text-white transition hover:-translate-y-1 md:h-[420px]"
                style={{
                  backgroundImage:
                    "linear-gradient(transparent,#051630 95%),url('/atlas/" +
                    step.image +
                    ".jpg')",
                }}
              >
                <span className="w-fit rounded-full bg-[#006578] px-3 py-1 text-xs">
                  الخطوة 0{i + 1}
                </span>
                <h3 className="my-3 text-2xl font-bold">{step.title}</h3>
                <p>{step.text}</p>
                <span className="mt-5 text-cyan-100">اعرف المزيد ←</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <section id="countries" className="scroll-mt-16 my-8 bg-[#edf4fd] py-16">
        <div className="mx-auto max-w-[1360px] px-4 md:px-8 lg:px-12">
          <p className="font-bold text-[#006578]">٠٢　/　أدلّة الدول</p>
          <h2 className="mt-2 mb-8 text-[28px] md:text-[36px] font-bold">
            وجهات مميزة
          </h2>
          <div className="grid gap-6 lg:gap-8 md:grid-cols-6 lg:grid-cols-10">
            {countries.map((country, i) => (
              <Link
                key={country.path}
                to={"/destinations/" + country.path}
                className={
                  "rounded-3xl border border-[#0f4c8114] bg-white p-6 shadow-sm hover:shadow-lg " +
                  (i < 2
                    ? "md:col-span-3 lg:col-span-5"
                    : i === 4
                      ? "md:col-span-2 lg:col-span-4"
                      : "md:col-span-2 lg:col-span-3")
                }
              >
                <img
                  loading="lazy"
                  className={
                    i < 2
                      ? "h-56 w-full rounded-2xl object-cover"
                      : "h-44 w-full rounded-2xl object-cover"
                  }
                  src={"/atlas/" + country.image + ".jpg"}
                  alt={country.name}
                />
                <p className="mt-4 text-sm text-[#006578]">{country.area}</p>
                <h3 className="my-2 text-2xl font-bold">{country.name}</h3>
                <p className="text-slate-600">{country.text}</p>
                <span className="mt-5 block font-bold text-navy">
                  استكشف الدليل ←
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-[1360px] px-4 md:px-8 lg:px-12">
        <section id="tools" className="scroll-mt-16 py-12">
          <p className="font-bold text-[#006578]">٠٣　/　التخطيط</p>
          <h2 className="mt-2 mb-8 text-[28px] md:text-[36px] font-bold">
            أدوات السفر
          </h2>
          <div className="grid gap-6 lg:gap-8 md:grid-cols-3">
            <article className="flex flex-col gap-4 rounded-3xl border border-[#0f4c8114] bg-white p-6 lg:p-8 shadow-sm">
              <span
                aria-hidden="true"
                className="grid size-12 place-items-center rounded-xl bg-[#edf4fd] text-2xl text-[#006578]"
              >
                ◫
              </span>
              <h3 className="text-xl font-bold">حاسبة الميزانية</h3>
              <p className="text-sm text-slate-600">
                حدّد هدفك اليومي وقارنه بتقدير تكلفة رحلتك.
              </p>
              <label>المصروف اليومي المقترح للفرد</label>
              <input
                aria-label="المصروف اليومي"
                type="range"
                min="50"
                max="400"
                value={daily}
                onChange={(e) => setDaily(Number(e.target.value))}
              />
              <p>
                {daily} دولار يومياً · {daily * 7} دولار أسبوعياً
              </p>
              <Link
                className="mt-auto rounded-lg bg-[#edf4fd] p-3 font-bold text-[#006578] text-sm"
                to={"/budget-calculator?daily=" + daily}
              >
                احسب تكلفة الرحلة ←
              </Link>
            </article>
            <article className="flex flex-col gap-4 rounded-3xl border border-[#0f4c8114] bg-white p-6 lg:p-8 shadow-sm">
              <span
                aria-hidden="true"
                className="grid size-12 place-items-center rounded-xl bg-[#edf4fd] text-2xl text-[#006578]"
              >
                ⇄
              </span>
              <h3 className="text-xl font-bold">محول العملات</h3>
              <p className="text-sm text-slate-600">
                استخدم سعر الصرف الذي يقدّمه لك البنك.
              </p>
              <label>
                المبلغ بالدولار
                <input
                  className="w-full rounded-lg bg-slate-100 p-2"
                  type="number"
                  min="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </label>
              <label>
                سعر الدولار بالشيكل
                <input
                  className="w-full rounded-lg bg-slate-100 p-2"
                  type="number"
                  step="any"
                  min="0"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                />
              </label>
              <p>
                {Number(rate) > 0 && amount !== "" && Number(amount) >= 0
                  ? (Number(amount) * Number(rate)).toFixed(2) + " شيكل"
                  : "أدخل المبلغ وسعر الصرف يدوياً"}
              </p>
              <Link
                className="mt-auto rounded-lg bg-[#edf4fd] p-3 font-bold text-[#006578] text-sm"
                to="/currency-converter"
              >
                فتح المحول ←
              </Link>
            </article>
            <article className="flex flex-col gap-4 rounded-3xl border border-[#0f4c8114] bg-white p-6 lg:p-8 shadow-sm">
              <span
                aria-hidden="true"
                className="grid size-12 place-items-center rounded-xl bg-[#edf4fd] text-2xl text-[#006578]"
              >
                ☷
              </span>
              <h3 className="text-xl font-bold">قائمة التجهيز</h3>
              <p className="text-sm text-slate-600">
                ضع علامة بجانب الأغراض التي جهّزتها.
              </p>
              {["جواز السفر", "تذاكر الطيران", "شاحن الهاتف"].map((item) => (
                <label key={item}>
                  <input className="ml-2" type="checkbox" />
                  {item}
                </label>
              ))}
              <Link
                className="mt-auto rounded-lg bg-[#edf4fd] p-3 font-bold text-[#006578] text-sm"
                to="/packing-checklist"
              >
                القائمة الكاملة ←
              </Link>
            </article>
          </div>
        </section>

        <section id="tips" className="scroll-mt-16 pt-12 pb-28">
          <p className="font-bold text-[#006578]">٠٤　/　معلومات تهمّك</p>
          <h2 className="mt-2 mb-8 text-[28px] md:text-[36px] font-bold">
            قبل ما تسافر
          </h2>
          <div className="grid gap-6 lg:gap-8 md:grid-cols-2">
            <article className="rounded-3xl border border-[#0f4c8114] bg-white p-6 lg:p-8 shadow-sm">
              <h3 className="mb-5 text-xl font-bold">نصائح السفر</h3>
              <ul className="mb-6 list-inside list-disc space-y-4 marker:text-[#006578]">
                <li>احتفظ بنسخة من حجوزاتك دون اتصال بالإنترنت.</li>
                <li>راجع وزن الأمتعة المسموح به على تذكرتك.</li>
                <li>احفظ عنوان السكن وطريقة الوصول إليه.</li>
              </ul>
              <Link className="text-[#006578]" to="/travel-tips">
                كل النصائح ←
              </Link>
            </article>
            <article className="rounded-3xl border border-[#0f4c8114] bg-white p-6 lg:p-8 shadow-sm">
              <h3 className="mb-5 text-xl font-bold">الأسئلة الشائعة</h3>
              {questions.map((item) => (
                <details
                  key={item.q}
                  className="mb-3 rounded-lg bg-slate-50 p-3"
                >
                  <summary className="cursor-pointer">{item.q}</summary>
                  <p className="pt-3 text-slate-600">{item.a}</p>
                </details>
              ))}
              <Link className="text-[#006578]" to="/faq">
                كل الأسئلة ←
              </Link>
            </article>
          </div>
        </section>
      </div>
    </>
  );
}
