"use client";

import { useState } from "react";
import { notFound } from "next/navigation";
import { PROPERTIES } from "@/app/data/properties";
import Calendar from "@/app/components/Calendar";
import BookingPanel from "@/app/components/BookingPanel";
import { formatCurrency, formatDateShort, diffDays, SERVICE_FEE, CLEANING_FEE } from "@/app/lib/utils";
import { use } from "react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function PropertyPage({ params }: PageProps) {
  const { id } = use(params);
  const property = PROPERTIES.find((p) => p.id === id);
  if (!property) notFound();

  const [selectedStart, setSelectedStart] = useState<Date | null>(null);
  const [selectedEnd, setSelectedEnd] = useState<Date | null>(null);
  const [showBooking, setShowBooking] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  function handleRangeSelect(start: Date | null, end: Date | null) {
    setSelectedStart(start);
    setSelectedEnd(end);
  }

  const nights = selectedStart && selectedEnd ? diffDays(selectedStart, selectedEnd) : 0;
  const subtotal = nights * property.pricePerNight;
  const total = subtotal + CLEANING_FEE() + SERVICE_FEE(subtotal);

  return (
    <main className="pt-24 pb-32 max-w-7xl mx-auto px-6">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-gray-400">
        <a href="/" className="hover:text-[#964400] transition-colors">Início</a>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="hover:text-[#964400] cursor-pointer">{property.city}</span>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="text-[#1B3A2D] font-bold">{property.name}</span>
      </nav>

      {/* Image Gallery */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-12 h-[420px] md:h-[560px]">
        <div className="md:col-span-8 h-full overflow-hidden rounded-2xl group relative cursor-pointer"
          onClick={() => setActiveImage(0)}>
          <img
            src={property.images[0]}
            alt={property.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1B3A2D]/30 to-transparent pointer-events-none" />
        </div>
        <div className="hidden md:flex md:col-span-4 flex-col gap-3 h-full">
          <div
            className="h-1/2 overflow-hidden rounded-2xl group cursor-pointer"
            onClick={() => setActiveImage(1)}
          >
            <img
              src={property.images[1] || property.images[0]}
              alt={property.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          <div className="h-1/2 overflow-hidden rounded-2xl group relative cursor-pointer"
            onClick={() => setActiveImage(2)}>
            <img
              src={property.images[2] || property.images[0]}
              alt={property.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-[#1B3A2D]/20" />
            <button className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg text-xs uppercase tracking-widest font-bold flex items-center gap-1.5 hover:bg-white transition-colors text-[#1B3A2D]">
              <span className="material-symbols-outlined text-sm">grid_view</span>
              Ver fotos
            </button>
          </div>
        </div>
      </section>

      {/* Content + Booking */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-14">
        {/* Left: Info */}
        <div className="lg:col-span-2 flex flex-col gap-10">
          {/* Title */}
          <div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#1B3A2D] tracking-tight leading-tight mb-4">
              {property.name}
            </h1>
            <div className="flex flex-wrap items-center gap-5 text-gray-500 text-sm">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">location_on</span>
                {property.location}
              </span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">group</span>
                {property.guests} Hóspedes
              </span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">king_bed</span>
                {property.bedrooms} Quartos
              </span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-[#C9A84C]"
                  style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                {property.rating} ({property.reviewCount} avaliações)
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="bg-[#f9f9ff] p-8 rounded-2xl border border-gray-100">
            <h2 className="text-2xl font-serif font-bold mb-4 text-[#1B3A2D]">Sobre este espaço</h2>
            <p className="text-gray-600 leading-relaxed text-lg">{property.description}</p>
          </div>

          {/* Amenities */}
          <div>
            <h2 className="text-2xl font-serif font-bold mb-7 text-[#1B3A2D]">O que este lugar oferece</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {property.amenities.map((amenity) => (
                <div key={amenity.label} className="flex items-center gap-3 group">
                  <div className="w-11 h-11 rounded-xl bg-gray-50 flex items-center justify-center group-hover:bg-[#1B3A2D] group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-[20px] text-[#964400] group-hover:text-white">
                      {amenity.icon}
                    </span>
                  </div>
                  <span className="font-medium text-sm text-gray-700">{amenity.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Calendar */}
          <div className="bg-white p-8 rounded-2xl shadow-card border border-gray-100">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-serif font-bold text-[#1B3A2D]">Selecione as datas</h2>
              {selectedStart && selectedEnd && (
                <span className="text-sm font-bold text-[#005ab4] bg-blue-50 px-3 py-1.5 rounded-full">
                  {nights} noite{nights !== 1 ? "s" : ""} selecionada{nights !== 1 ? "s" : ""}
                </span>
              )}
            </div>
            <Calendar
              reservedDates={property.reservedDates}
              onRangeSelect={handleRangeSelect}
              selectedStart={selectedStart}
              selectedEnd={selectedEnd}
            />

            {/* CTA after selection */}
            {selectedStart && selectedEnd && (
              <div className="mt-8 p-5 bg-[#ffdbc9]/30 rounded-xl border border-[#ffdbc9] flex flex-col sm:flex-row justify-between items-center gap-4">
                <div>
                  <div className="text-sm text-gray-500 mb-1">
                    {formatDateShort(selectedStart)} → {formatDateShort(selectedEnd)} · {nights} noite{nights !== 1 ? "s" : ""}
                  </div>
                  <div className="font-serif text-xl font-bold text-[#1B3A2D]">
                    {formatCurrency(total)} <span className="text-sm font-sans font-normal text-gray-400">total estimado</span>
                  </div>
                </div>
                <button
                  onClick={() => setShowBooking(true)}
                  className="bg-[#bd5700] text-white px-7 py-3 rounded-xl font-bold text-sm hover:scale-105 transition-transform flex items-center gap-2 whitespace-nowrap shadow-lg"
                >
                  <span className="material-symbols-outlined text-[18px]">event_available</span>
                  Reservar Agora
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right: Sticky booking widget */}
        <aside className="relative">
          <div className="sticky top-28 bg-white p-8 rounded-2xl shadow-card border border-gray-100">
            <div className="flex justify-between items-baseline mb-6">
              <div>
                <span className="text-3xl font-serif font-bold text-[#005ab4]">
                  {formatCurrency(property.pricePerNight)}
                </span>
                <span className="text-gray-400 text-sm ml-1">/ noite</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[#C9A84C] text-sm"
                  style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="text-sm font-bold text-gray-600">{property.rating}</span>
              </div>
            </div>

            {selectedStart && selectedEnd ? (
              <>
                <div className="grid grid-cols-2 divide-x divide-gray-100 border border-gray-200 rounded-xl mb-4 overflow-hidden">
                  <div className="p-4">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400 block mb-1">Check-in</span>
                    <span className="font-bold text-[#1B3A2D] text-sm">{formatDateShort(selectedStart)}</span>
                  </div>
                  <div className="p-4">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400 block mb-1">Check-out</span>
                    <span className="font-bold text-[#1B3A2D] text-sm">{formatDateShort(selectedEnd)}</span>
                  </div>
                </div>

                <div className="space-y-2 mb-5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">{formatCurrency(property.pricePerNight)} × {nights} noites</span>
                    <span className="font-semibold">{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Taxa de limpeza</span>
                    <span className="font-semibold">{formatCurrency(CLEANING_FEE())}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Taxa de serviço</span>
                    <span className="font-semibold">{formatCurrency(SERVICE_FEE(subtotal))}</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-gray-100">
                    <span className="font-bold text-[#1B3A2D]">Total</span>
                    <span className="font-serif font-bold text-[#005ab4] text-lg">{formatCurrency(total)}</span>
                  </div>
                </div>

                <button
                  onClick={() => setShowBooking(true)}
                  className="w-full bg-[#1B3A2D] text-white py-4 rounded-xl font-bold hover:scale-[1.02] transition-transform active:scale-95 shadow-lg"
                >
                  Reservar Agora
                </button>
              </>
            ) : (
              <>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center mb-5">
                  <span className="material-symbols-outlined text-gray-300 text-3xl block mb-2">calendar_month</span>
                  <p className="text-gray-400 text-sm">Selecione as datas no calendário abaixo para ver o valor total</p>
                </div>
                <button
                  disabled
                  className="w-full bg-gray-200 text-gray-400 py-4 rounded-xl font-bold cursor-not-allowed"
                >
                  Selecione as datas
                </button>
              </>
            )}

            <p className="text-center text-[10px] uppercase tracking-widest text-gray-300 mt-4">
              Você ainda não será cobrado
            </p>
          </div>
        </aside>
      </div>

      {/* Mobile sticky bar */}
      {selectedStart && selectedEnd && (
        <div className="md:hidden fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-md border-t border-gray-100 px-5 py-4 flex justify-between items-center z-40 shadow-xl">
          <div>
            <span className="text-xl font-serif font-bold text-[#1B3A2D]">{formatCurrency(total)}</span>
            <span className="text-xs text-gray-400 block">{formatDateShort(selectedStart)} — {formatDateShort(selectedEnd)}</span>
          </div>
          <button
            onClick={() => setShowBooking(true)}
            className="bg-[#bd5700] text-white px-7 py-3 rounded-xl font-bold text-sm shadow-md"
          >
            Reservar
          </button>
        </div>
      )}

      {/* Booking Panel */}
      {showBooking && selectedStart && selectedEnd && (
        <BookingPanel
          property={property}
          checkIn={selectedStart}
          checkOut={selectedEnd}
          onClose={() => setShowBooking(false)}
        />
      )}
    </main>
  );
}
