import { Link } from "react-router-dom";
import { useCanada } from "../hooks/useCanada";

import NoticeBanner from "../components/travel/NoticeBanner";
import LoadingState from "../components/travel/LoadingState";
import ErrorState from "../components/travel/ErrorState";

import CountryInfoCard from "../components/destinations/CountryInfoCard";
import CountrySectionCard from "../components/destinations/CountrySectionCard";

export default function Canada() {
  const { country, loading, error, reload } = useCanada();

  return (
    <main dir="rtl" className="min-h-screen bg-[#F4F8FC]">

      <section className="relative overflow-hidden bg-[#0F4C81] px-6 py-16 text-white md:py-24">

        <div className="absolute -left-20 -top-32 h-96 w-96 rounded-full bg-white/5"></div>

        <div className="absolute -bottom-48 right-0 h-96 w-96 rounded-full bg-white/5"></div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">

          <div>

            <Link
              to="/"
              className="mb-6 inline-block text-sm text-blue-200 hover:text-white"
            >
              الرئيسية / الوجهات / كندا
            </Link>

            <span className="mb-5 block w-fit rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
              وجهات بوصلة · أمريكا الشمالية
            </span>

            <h1 className="mb-3 text-5xl font-bold md:text-7xl">
              {country?.name || "كندا"}
            </h1>

            <p className="mb-6 text-2xl tracking-widest text-blue-200">
              {country?.englishName || "Canada"}
            </p>

            <div className="mb-6 h-1 w-16 rounded-full bg-[#D52B1E]"></div>

            <p className="max-w-xl text-lg leading-loose text-blue-100">
              {country?.description ||
                "دليلك للاستعداد للسفر إلى كندا."}
            </p>

            <a
              href="#canada-guide"
              className="mt-8 inline-block rounded-xl bg-white px-6 py-3 font-bold text-[#0F4C81] transition hover:bg-blue-100"
            >
              استكشف دليل السفر ↓
            </a>

          </div>

          <div className="flex justify-center">

            <div className="w-full max-w-sm rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm md:p-10">

              <div className="flex h-44 overflow-hidden rounded-2xl bg-white shadow-xl">

                <div className="w-1/4 bg-[#D52B1E]"></div>

                <div className="flex flex-1 items-center justify-center text-6xl">
                  🍁
                </div>

                <div className="w-1/4 bg-[#D52B1E]"></div>

              </div>

              <div className="mt-6 text-center">

                <h2 className="text-xl font-bold tracking-widest">
                  CANADA
                </h2>

                <p className="mt-2 text-sm text-blue-200">
                  وجهتك القادمة تبدأ من هنا
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      <div className="mx-auto max-w-7xl px-5 py-10">

        <NoticeBanner />

        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} onRetry={reload} />
        ) : country ? (
          <>

            <section className="mb-16">

              <span className="text-sm font-bold text-[#D52B1E]">
                اكتشف الوجهة
              </span>

              <h2 className="mb-2 mt-2 text-3xl font-bold text-[#0F4C81]">
                كندا في لمحة
              </h2>

              <p className="mb-7 text-gray-500">
                معلومات أساسية تحتاج إلى معرفتها قبل رحلتك.
              </p>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                <CountryInfoCard
                  icon="🏛️"
                  label="العاصمة"
                  value={country.capital}
                />

                <CountryInfoCard
                  icon="💵"
                  label="العملة"
                  value={country.currency}
                />

                <CountryInfoCard
                  icon="🕒"
                  label="المنطقة الزمنية"
                  value={country.timeZone}
                />

                <CountryInfoCard
                  icon="🛂"
                  label="التأشيرة"
                  value={country.visaType}
                />

              </div>

            </section>

            <section
              id="canada-guide"
              className="mb-16 scroll-mt-24"
            >

              <span className="text-sm font-bold text-[#D52B1E]">
                خطط بثقة
              </span>

              <h2 className="mb-2 mt-2 text-3xl font-bold text-[#0F4C81]">
                دليلك للسفر إلى كندا
              </h2>

              <p className="mb-8 text-gray-500">
                كل ما تحتاج إلى معرفته لتجهيز رحلتك القادمة.
              </p>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

                {country.sections.map((section) => (
                  <CountrySectionCard
                    key={section.id}
                    section={section}
                  />
                ))}

              </div>

            </section>

            <section className="rounded-3xl bg-[#0F4C81] p-8 text-white md:p-12">

              <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">

                <div>

                  <span className="text-sm text-blue-200">
                    أدوات بوصلة للسفر
                  </span>

                  <h2 className="mb-3 mt-3 text-3xl font-bold">
                    رحلتك تبدأ بخطة جيدة
                  </h2>

                  <p className="max-w-xl leading-loose text-blue-100">
                    خطط لتكاليف السفر والإقامة والمواصلات
                    وحدد ميزانيتك قبل الانطلاق.
                  </p>

                </div>

                <Link
                  to="/budget-calculator"
                  className="shrink-0 rounded-xl bg-white px-7 py-4 font-bold text-[#0F4C81] transition hover:bg-blue-100"
                >
                  احسب ميزانية رحلتك ←
                </Link>

              </div>

            </section>

          </>
        ) : (
          <p className="rounded-xl bg-white p-6 text-gray-600">
            لا توجد معلومات متاحة حاليًا.
          </p>
        )}

      </div>

    </main>
  );
}