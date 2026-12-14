import type { CrossingTip } from "../../types/crossing";

interface CrossingTipCardProps {
  tip: CrossingTip;
}

export default function CrossingTipCard({
  tip,
}: CrossingTipCardProps) {
  const icons: Record<string, string> = {
    clock: "⏰",
    luggage: "🧳",
    documents: "📄",
  };

  return (
    <article className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

      <div className="mb-4 text-4xl">
        {icons[tip.icon] || "ℹ️"}
      </div>

      <h3 className="mb-3 text-xl font-bold text-[#0F4C81]">
        {tip.title}
      </h3>

      <p className="leading-relaxed text-gray-600">
        {tip.description}
      </p>

    </article>
  );
}