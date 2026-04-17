import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  features?: string[];
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  href,
  features,
}: ServiceCardProps) {
  return (
    <article className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-[#1e3a8a]/20 transition-all duration-300 flex flex-col h-full">
      <div className="w-12 h-12 bg-blue-50 group-hover:bg-[#1e3a8a] rounded-xl flex items-center justify-center mb-4 transition-colors duration-300">
        <Icon
          size={24}
          className="text-[#1e3a8a] group-hover:text-white transition-colors duration-300"
          aria-hidden="true"
        />
      </div>

      <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#1e3a8a] transition-colors">
        {title}
      </h3>

      <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-4">{description}</p>

      {features && features.length > 0 && (
        <ul className="space-y-1 mb-4">
          {features.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-sm text-gray-600">
              <span className="w-1.5 h-1.5 bg-[#ea580c] rounded-full flex-shrink-0" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
      )}

      <Link
        href={href}
        className="flex items-center gap-1.5 text-[#1e3a8a] font-semibold text-sm hover:gap-2.5 transition-all group-hover:text-[#ea580c]"
        aria-label={`Mehr über ${title} erfahren`}
      >
        Mehr erfahren
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </article>
  );
}
