import type { CountrySection } from "../../types/country";

interface CountrySectionCardProps {
  section: CountrySection;
}

export default function CountrySectionCard({
  section,
}: CountrySectionCardProps) {
  const icons: Record<string, string> = {
    passport: "🛂",
    transport: "🚆",
    money: "💳",
    weather: "🌤️",
    tips: "💡",
  };

  return (
    <article className="group rounded-2xl border border-[#E3EAF3] bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">

      <div className="mb-6 flex items-center justify-between">

        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#EAF3FC] text-3xl">
          {icons[section.icon] || "ℹ️"}
        </div>

        <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-[#D52B1E]">
          دليل السفر
        </span>

      </div>

      <h2 className="mb-4 text-xl font-bold text-[#0F4C81]">
        {section.title}
      </h2>

      <div className="mb-4 h-1 w-10 rounded-full bg-[#2A9BB5]"></div>

      <p className="leading-loose text-gray-600">
        {section.description}
      </p>

    </article>
  );
}