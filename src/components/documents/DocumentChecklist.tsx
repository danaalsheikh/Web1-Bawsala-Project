import { useChecklist } from "../../hooks/useChecklist";
import LoadingState from "../travel/LoadingState";
import ErrorState from "../travel/ErrorState";

export default function DocumentChecklist() {
  const {
    checklist,
    loading,
    error,
    updating,
    toggleItem,
    reload,
  } = useChecklist();

  const completedCount = checklist.filter(
    (item) => item.completed
  ).length;

  const progress =
    checklist.length === 0
      ? 0
      : Math.round((completedCount / checklist.length) * 100);

  return (
    <aside className="h-fit rounded-3xl border border-blue-100 bg-white p-6 shadow-md">
      <h2 className="mb-3 text-2xl font-bold text-[#0F4C81]">
        قائمة التحقق قبل السفر
      </h2>

      {loading ? (
        <LoadingState />
      ) : (
        <>
          {error && (
            <ErrorState message={error} onRetry={reload} />
          )}

          <p className="mb-3 text-gray-600">
            تم تجهيز {completedCount} من {checklist.length}
          </p>

          <div
            role="progressbar"
            aria-label="نسبة تجهيز الوثائق"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mb-2 h-3 overflow-hidden rounded-full bg-gray-200"
          >
            <div
              className="h-full rounded-full bg-[#2A9BB5] transition-all"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <p className="mb-6 text-sm text-gray-600">
            {progress}%
          </p>

          <div className="space-y-4">
            {checklist.map((item) => (
              <label
                key={item.id}
                className="flex cursor-pointer items-center gap-3"
              >
                <input
                  type="checkbox"
                  checked={item.completed}
                  disabled={updating}
                  onChange={(event) =>
                    toggleItem(item.id, event.target.checked)
                  }
                  className="h-5 w-5 accent-[#0F4C81]"
                />

                <span
                  className={
                    item.completed
                      ? "text-gray-400 line-through"
                      : "text-gray-700"
                  }
                >
                  {item.title}
                </span>
              </label>
            ))}

            {!error && checklist.length === 0 && (
              <p className="text-gray-500">
                لا توجد عناصر في قائمة التحقق.
              </p>
            )}
          </div>

          {updating && (
            <p role="status" className="mt-4 text-sm text-blue-600">
              جارٍ حفظ التغييرات...
            </p>
          )}
        </>
      )}
    </aside>
  );
}