import type { TravelDocument } from "../../types/document";

interface DocumentCardProps {
  document: TravelDocument;
}

export default function DocumentCard({
  document,
}: DocumentCardProps) {
  const icons: Record<string, string> = {
    passport: "🛂",
    visa: "📄",
    insurance: "🛡️",
    booking: "✈️",
    money: "💳",
    photo: "📷",
  };

  let statusText = "";
  let statusColor = "";

  if (document.status === "required") {
    statusText = "مطلوب";
    statusColor = "bg-red-100 text-red-700";
  } else if (document.status === "recommended") {
    statusText = "موصى به";
    statusColor = "bg-green-100 text-green-700";
  } else {
    statusText = "حسب الوجهة";
    statusColor = "bg-yellow-100 text-yellow-700";
  }

  return (
    <article className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-4 text-4xl">
        {icons[document.icon] || "📄"}
      </div>

      <h2 className="mb-3 text-xl font-bold text-[#0F4C81]">
        {document.title}
      </h2>

      <p className="mb-5 leading-relaxed text-gray-600">
        {document.description}
      </p>

      <span
        className={`rounded-full px-3 py-1 text-sm ${statusColor}`}
      >
        {statusText}
      </span>
    </article>
  );
}