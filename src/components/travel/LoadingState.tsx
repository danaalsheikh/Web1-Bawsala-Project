export default function LoadingState() {
  return (
    <div role="status" className="flex flex-col items-center justify-center py-16">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-[#0F4C81]"></div>

      <p className="mt-4 text-gray-600">
        جارٍ تحميل البيانات...
      </p>
    </div>
  );
}
