interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export default function ErrorState({
  message,
  onRetry,
}: ErrorStateProps) {
  return (
    <div role="alert" className="my-6 rounded-xl border border-red-200 bg-red-50 p-6 text-center">
      <p className="mb-4 text-red-700">
        {message}
      </p>

      <button
        onClick={onRetry}
        className="rounded-lg bg-[#0F4C81] px-5 py-2 text-white transition hover:bg-[#1F6FB2]"
      >
        إعادة المحاولة
      </button>
    </div>
  );
}