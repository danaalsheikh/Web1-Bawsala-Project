import { useCrossings } from "../hooks/useCrossings";

import PageHero from "../components/travel/PageHero";
import NoticeBanner from "../components/travel/NoticeBanner";
import LoadingState from "../components/travel/LoadingState";
import ErrorState from "../components/travel/ErrorState";

import CrossingCard from "../components/crossings/CrossingCard";
import CrossingTipCard from "../components/crossings/CrossingTipCard";

export default function Crossings() {
  const {
    crossings,
    tips,
    loading,
    error,
    reload,
  } = useCrossings();

  return (
    <main dir="rtl" className="min-h-screen bg-[#F4F8FC]">

      <PageHero
        title="المعابر وطرق السفر"
        description="تعرف على مسارات السفر واستعد لرحلتك بخطوات واضحة."
      />

      <div className="mx-auto max-w-7xl px-5 py-8">

        <NoticeBanner />

        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState
            message={error}
            onRetry={reload}
          />
        ) : (
          <>

            <section className="mb-16">

              <h2 className="mb-3 text-3xl font-bold text-[#0F4C81]">
                مسارات السفر
              </h2>

              <p className="mb-8 text-gray-600">
                تعرف على خيارات السفر بحسب الوثائق والتصاريح المتاحة.
              </p>

              {crossings.length === 0 ? (
                <p className="rounded-xl bg-white p-6 text-gray-500">
                  لا توجد مسارات سفر متاحة حاليًا.
                </p>
              ) : (
                <div className="grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">

                  {crossings.map((crossing) => (
                    <CrossingCard
                      key={crossing.id}
                      crossing={crossing}
                    />
                  ))}

                </div>
              )}

            </section>

            <section className="mb-12">

              <h2 className="mb-3 text-3xl font-bold text-[#0F4C81]">
                ماذا تتوقع أثناء السفر؟
              </h2>

              <p className="mb-8 text-gray-600">
                نصائح تساعدك على الاستعداد وتجنب المشكلات أثناء الرحلة.
              </p>

              {tips.length === 0 ? (
                <p className="text-gray-500">
                  لا توجد نصائح متاحة حاليًا.
                </p>
              ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

                  {tips.map((tip) => (
                    <CrossingTipCard
                      key={tip.id}
                      tip={tip}
                    />
                  ))}

                </div>
              )}

            </section>

          </>
        )}

      </div>

    </main>
  );
}