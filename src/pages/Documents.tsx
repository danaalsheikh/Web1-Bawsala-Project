import { useDocuments } from "../hooks/useDocuments";
import PageHero from "../components/travel/PageHero";
import NoticeBanner from "../components/travel/NoticeBanner";
import LoadingState from "../components/travel/LoadingState";
import ErrorState from "../components/travel/ErrorState";
import DocumentCard from "../components/documents/DocumentCard";
import DocumentChecklist from "../components/documents/DocumentChecklist";

export default function Documents() {
  const {
    documents,
    loading,
    error,
    reload,
  } = useDocuments();

  return (
    <main dir="rtl" className="min-h-screen bg-[#F4F8FC]">
      <PageHero
        title="وثائق السفر"
        description="كل ما تحتاج إلى تجهيزه قبل بدء رحلتك."
        image="/images/documents.jpg"
      />

      <div className="mx-auto max-w-7xl px-5 py-8">
        <NoticeBanner />

        <div className="mb-8">
          <h2 className="mb-3 text-3xl font-bold text-[#0F4C81]">
            الوثائق الأساسية
          </h2>

          <p className="text-gray-600">
            تعرف على أهم الوثائق التي قد تحتاجها أثناء السفر.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <section className="lg:col-span-2">
            {loading ? (
              <LoadingState />
            ) : error ? (
              <ErrorState
                message={error}
                onRetry={reload}
              />
            ) : documents.length === 0 ? (
              <p className="rounded-xl bg-white p-6 text-gray-500">
                لا توجد وثائق متاحة حاليًا.
              </p>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2">
                {documents.map((document) => (
                  <DocumentCard
                    key={document.id}
                    document={document}
                  />
                ))}
              </div>
            )}
          </section>

          <DocumentChecklist />
        </div>
      </div>
    </main>
  );
}