import { useEffect } from "react";
import { Link } from "react-router-dom";

const facts = [
  { title: "العاصمة", value: "أمستردام" },
  { title: "العملة", value: "اليورو (€)" },
  { title: "التوقيت", value: "CET / CEST" },
  { title: "المنطقة", value: "شنغن" },
];
const transport = [
  {
    name: "القطارات",
    info: "خطّط لرحلة بين المدن وابحث عن مواعيد القطارات.",
    url: "https://www.ns.nl/en",
  },
  {
    name: "المواصلات العامة",
    info: "قارن بين الحافلات والترام والمترو لمسارك.",
    url: "https://9292.nl/en/",
  },
  {
    name: "الدراجات",
    info: "استكشف خيارات استئجار دراجة في أمستردام.",
    url: "https://www.iamsterdam.com/en/travel-stay/getting-around/cycling-in-amsterdam",
  },
];
const tips = [
  {
    name: "الإكراميات",
    info: "راجع تفاصيل الفاتورة قبل إضافة إكرامية، وحدد مبلغاً يناسب ميزانيتك.",
  },
  {
    name: "حجز المتاحف",
    info: "اختر موعد زيارتك من موقع المتحف، واحتفظ بنسخة من التذكرة على هاتفك.",
  },
  {
    name: "تعبئة المياه",
    info: "احمل زجاجة قابلة لإعادة الاستخدام وابحث عن نقاط تعبئة مياه الشرب خلال جولتك.",
  },
];
const card =
  "rounded-2xl border-s-4 border-orange-500 bg-white p-5 shadow-md md:p-8 space-y-6";
const photo = "h-44 w-full rounded-xl object-cover";
const label = "text-xs font-bold text-orange-700";
export default function Netherlands() {
 useEffect(() => {
    window.scrollTo(0, 0);
   }, []);
  return (
    <>
      <header
        className="flex min-h-[580px] items-end bg-cover bg-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(transparent 5%,#071522ec),url('/atlas/21.jpg')",
        }}
      >
        <div className="mx-auto w-full max-w-[1360px] px-4 pt-32 pb-12 md:px-8 lg:px-12">
          <Link className="text-sm" to="/">
            الرئيسية
          </Link>
          　/　الوجهات　/　
          <span className="rounded-full bg-[#21468b] px-3 py-1 text-xs">
            غرب أوروبا
          </span>
          <h1 className="mt-6 text-[38px] leading-[46px] font-bold md:text-[56px] md:leading-[64px]">
            هولندا
          </h1>
          <p className="mt-3 text-lg">
            اكتشف قنوات أمستردام وفنونها ومسارات الدراجات بين أحيائها.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {facts.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-md"
              >
                <p className="text-xs text-sky-100">{item.title}</p>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </header>
      <div className="bg-[#fff6ef] px-4 py-12 md:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-12">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border-s-4 border-orange-500 bg-white p-6 shadow-sm">
            <div>
              <p className={label}>تنبيه قبل السفر</p>
              <p>تأكد من شروط الدخول لدى الجهات الرسمية قبل حجز رحلتك.</p>
            </div>
            <a
              href="https://www.netherlandsworldwide.nl/visa-the-netherlands"
              className="rounded-lg bg-[#edf4fd] px-4 py-2 text-sm text-navy"
            >
              البوابة الهولندية ↗
            </a>
          </div>
          <div className="grid items-start gap-8 lg:grid-cols-2">
            <article className={card}>
              <div>
                <p className={label}>٠١　/　الوثائق</p>
                <h2 className="mt-1 text-[28px] font-bold">متطلبات الدخول</h2>
              </div>
              <img
                className={photo}
                src="/atlas/22.jpg"
                alt="بوابات مراقبة الجوازات"
              />
              <p>
                جهّز ملف رحلتك حسب نوع جواز سفرك والغرض من الزيارة. استخدم هذه
                القائمة للتحضير الأولي.
              </p>
              <ul className="list-inside list-disc space-y-3 marker:text-orange-500">
                <li>تحقّق من صلاحية جواز السفر ومتطلبات التأشيرة.</li>
                <li>راجع تواريخ الدخول والمغادرة والمدة المسموح بها.</li>
                <li>احتفظ ببيانات الإقامة وحجز العودة.</li>
                <li>راجع متطلبات التأمين وإثبات تكاليف الرحلة.</li>
              </ul>
            </article>
            <article className={card}>
              <div>
                <p className={label}>٠٢　/　داخل هولندا</p>
                <h2 className="mt-1 text-[28px] font-bold">
                  التنقّل والمواصلات
                </h2>
              </div>
              <img
                className={photo}
                src="/atlas/23.jpg"
                alt="قطار هولندي في المحطة"
              />
              <p>
                ابدأ بتحديد وجهتك، ثم اختر وسيلة التنقل التي تناسب مسافتك ووقتك.
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                {transport.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    className="rounded-xl bg-[#edf4fd] p-4 text-sm leading-6 hover:bg-sky-100"
                  >
                    <b className="mb-2 block text-[#21468b]">{item.name} ↗</b>
                    {item.info}
                  </a>
                ))}
              </div>
            </article>
            <article className={card}>
              <div>
                <p className={label}>٠٣　/　الإنفاق</p>
                <h2 className="mt-1 text-[28px] font-bold">العملة والدفع</h2>
              </div>
              <img
                loading="lazy"
                className={photo}
                src="/atlas/24.jpg"
                alt="الدفع في مقهى"
              />
              <div className="flex items-center gap-5 rounded-xl bg-[#edf4fd] p-5">
                <b className="text-2xl text-[#21468b]">€ EUR</b>
                <p>
                  العملة المستخدمة هي اليورو. راجع رسوم التحويل والسحب لدى بنكك.
                </p>
              </div>
              <p>بطاقة الدفع　·　تأكد من تفعيل الاستخدام الدولي.</p>
              <p>الدفع بالهاتف　·　تحقق من دعم بطاقتك.</p>
              <p>النقد　·　اسأل المتجر عن وسائل الدفع المقبولة.</p>
            </article>
            <article className={card}>
              <div>
                <p className={label}>٠٤　/　حقيبتك</p>
                <h2 className="mt-1 text-[28px] font-bold">الطقس والتجهيزات</h2>
              </div>
              <img
                loading="lazy"
                className={photo}
                src="/atlas/25.jpg"
                alt="قنوات أمستردام في المساء"
              />
              <p>
                تابع توقعات الطقس قبل الخروج، وخذ معك طبقات خفيفة لتغيّر الجو
                خلال اليوم.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <p className="rounded-xl bg-[#edf4fd] p-4">
                  <strong className="block">سترة مطر</strong>اختر سترة خفيفة
                  تناسب المشي وركوب الدراجة.
                </p>
                <p className="rounded-xl bg-[#edf4fd] p-4">
                  <strong className="block">حذاء مريح</strong>جهّز حذاء مناسباً
                  للمشي على الطرق المرصوفة.
                </p>
              </div>
            </article>
          </div>
          <section className={card}>
            <div>
              <p className={label}>٠٥　/　من التجربة</p>
              <h2 className="mt-1 text-[28px] font-bold">
                نصائح عملية للمسافر
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {tips.map((item) => (
                <div key={item.name} className="rounded-xl bg-[#edf4fd] p-5">
                  <h3 className="mb-2 font-bold text-[#21468b]">{item.name}</h3>
                  <p>{item.info}</p>
                </div>
              ))}
            </div>
          </section>
          <section className="flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-linear-to-l from-[#21468b] to-[#004e5d] p-8 text-white shadow-lg md:p-12">
            <div>
              <h2 className="mb-3 text-3xl font-bold">خطّط لمصاريف رحلتك</h2>
              <p>قدّر تكاليف الطيران والسكن والطعام والتنقل في هولندا.</p>
            </div>
            <Link
              to="/budget-calculator"
              className="rounded-lg bg-orange-700 px-6 py-3 font-bold hover:bg-orange-800"
            >
              افتح حاسبة هولندا ←
            </Link>
          </section>
        </div>
      </div>
    </>
  );
}
