interface CountryInfoCardProps {
  icon: string;
  label: string;
  value: string;
}

export default function CountryInfoCard({
  icon,
  label,
  value,
}: CountryInfoCardProps) {
  return (
    <article className="group rounded-2xl border border-[#E3EAF3] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">

      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#F4F8FC] text-2xl transition group-hover:bg-blue-100">
        {icon}
      </div>

      <p className="mb-2 text-sm font-medium text-gray-500">
        {label}
      </p>

      <h3 className="text-lg font-bold leading-relaxed text-[#0F4C81]">
        {value}
      </h3>

      <div className="mt-5 h-1 w-8 rounded-full bg-[#D52B1E]"></div>

    </article>
  );
}