import Link from "next/link";
import { Property } from "@/app/types";
import { formatCurrency } from "@/app/lib/utils";

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const available = property.status === "available";

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2">
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={property.images[0]}
          alt={property.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Status badge */}
        <div
          className={`absolute top-4 right-4 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm ${
            available ? "bg-emerald-50/90" : "bg-rose-50/90"
          }`}
        >
          <span
            className={`w-2 h-2 rounded-full ${
              available ? "bg-emerald-500 animate-pulse" : "bg-rose-500"
            }`}
          />
          <span
            className={`text-[10px] font-bold uppercase tracking-wider ${
              available ? "text-emerald-800" : "text-rose-800"
            }`}
          >
            {available ? "Disponivel" : "Reservado"}
          </span>
        </div>
        {/* Rating */}
        <div className="absolute bottom-4 left-4 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1">
          <span className="material-symbols-outlined text-[#5F78A3] text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
          <span className="text-white text-xs font-bold">{property.rating}</span>
          <span className="text-white/70 text-xs">({property.reviewCount})</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-[#1275E2] mb-1 leading-tight">{property.name}</h3>
          <p className="text-gray-500 flex items-center gap-1 text-sm">
            <span className="material-symbols-outlined text-[14px]">location_on</span>
            {property.location}
          </p>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-5 text-gray-500 mb-5 py-4 border-y border-gray-100">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[#74777F] text-[18px]">group</span>
            <span className="text-sm font-medium">{property.guests}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[#74777F] text-[18px]">king_bed</span>
            <span className="text-sm font-medium">{property.bedrooms}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[#74777F] text-[18px]">bathtub</span>
            <span className="text-sm font-medium">{property.bathrooms}</span>
          </div>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-400 uppercase tracking-widest block font-bold">Diaria</span>
            <span className="text-xl font-bold text-[#1275E2]">{formatCurrency(property.pricePerNight)}</span>
          </div>
          <Link
            href={`/imovel/${property.id}`}
            className="bg-[#1275E2] text-white px-5 py-2.5 rounded-lg font-bold text-sm hover:scale-105 transition-transform active:scale-95 flex items-center gap-1.5"
          >
            Ver Detalhes
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

