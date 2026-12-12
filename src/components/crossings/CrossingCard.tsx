import { useState } from "react";
import type { Crossing } from "../../types/crossing";

interface CrossingCardProps {
  crossing: Crossing;
}

export default function CrossingCard({
  crossing,
}: CrossingCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  const icons: Record<string, string> = {
    bus: "🚌",
    plane: "✈️",
    route: "🗺️",
  };

  return (
    <article className="rounded-3xl border border-blue-100 bg-white p-6 shadow-md transition hover:shadow-lg">

      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
        {icons[crossing.icon] || "🗺️"}
      </div>

      <h2 className="mb-3 text-2xl font-bold text-[#0F4C81]">
        {crossing.title}
      </h2>

      <p className="mb-5 leading-relaxed text-gray-600">
        {crossing.description}
      </p>

      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="w-full rounded-xl bg-[#0F4C81] px-5 py-3 text-white transition hover:bg-[#1F6FB2]"
      >
        {isOpen ? "إخفاء الخطوات" : "عرض خطوات السفر"}
      </button>

      {isOpen && (
        <ol className="mt-6 space-y-5">
          {crossing.steps.map((step, index) => (
            <li key={index} className="flex items-start gap-4">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#BFD9F2] font-bold text-[#0F4C81]">
                {index + 1}
              </div>

              <p className="pt-2 leading-relaxed text-gray-700">
                {step}
              </p>

            </li>
          ))}
        </ol>
      )}

    </article>
  );
}