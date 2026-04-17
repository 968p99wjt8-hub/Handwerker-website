import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  location: string;
  rating: number;
  text: string;
  date: string;
  service?: string;
}

export default function TestimonialCard({
  name,
  location,
  rating,
  text,
  date,
  service,
}: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 flex flex-col h-full">
      {/* Sterne */}
      <div className="flex gap-0.5 mb-3" aria-label={`Bewertung: ${rating} von 5 Sternen`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={18}
            className={i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-200 fill-gray-200"}
            aria-hidden="true"
          />
        ))}
      </div>

      {/* Text */}
      <blockquote className="text-gray-700 text-sm leading-relaxed flex-1 mb-4">
        &ldquo;{text}&rdquo;
      </blockquote>

      {/* Service-Tag */}
      {service && (
        <div className="mb-3">
          <span className="text-xs bg-blue-50 text-[#1e3a8a] px-2 py-1 rounded-full font-medium">
            {service}
          </span>
        </div>
      )}

      {/* Autor */}
      <div className="flex items-center justify-between border-t border-gray-100 pt-4">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-full bg-[#1e3a8a] flex items-center justify-center text-white font-semibold text-sm flex-shrink-0"
            aria-hidden="true"
          >
            {name.charAt(0)}
          </div>
          <div>
            <div className="font-semibold text-gray-900 text-sm">{name}</div>
            <div className="text-gray-500 text-xs">{location}</div>
          </div>
        </div>
        <time className="text-gray-400 text-xs" dateTime={date}>
          {new Date(date).toLocaleDateString("de-DE", {
            year: "numeric",
            month: "long",
          })}
        </time>
      </div>
    </div>
  );
}
