"use client";

import { useState, useEffect } from "react";
import { Property, BookingForm } from "@/app/types";
import {
  formatCurrency,
  formatDateShort,
  diffDays,
  SERVICE_FEE,
  CLEANING_FEE,
  maskCPF,
  maskPhone,
} from "@/app/lib/utils";
import { useRouter } from "next/navigation";

interface BookingPanelProps {
  property: Property;
  checkIn: Date;
  checkOut: Date;
  onClose: () => void;
}

export default function BookingPanel({ property, checkIn, checkOut, onClose }: BookingPanelProps) {
  const router = useRouter();
  const nights = diffDays(checkIn, checkOut);
  const subtotal = property.pricePerNight * nights;
  const cleaning = CLEANING_FEE();
  const service = SERVICE_FEE(subtotal);
  const total = subtotal + cleaning + service;
  const minEntry = Math.round(total * 0.5);

  const [form, setForm] = useState<BookingForm>({
    guestName: "",
    guestCpf: "",
    guestPhone: "",
    guestEmail: "",
    paymentType: "partial",
    entryValue: minEntry,
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  function handleSubmit() {
    if (!form.guestName || !form.guestCpf || !form.guestPhone || !form.guestEmail) {
      alert("Por favor, preencha todos os campos obrigatórios.");
      return;
    }
    setLoading(true);
    // Simulate ERP notification
    setTimeout(() => {
      setLoading(false);
      const params = new URLSearchParams({
        property: property.name,
        checkIn: checkIn.toISOString(),
        checkOut: checkOut.toISOString(),
        nights: nights.toString(),
        total: total.toString(),
        entry: form.paymentType === "full" ? total.toString() : form.entryValue.toString(),
        paymentType: form.paymentType,
        guest: form.guestName,
      });
      router.push(`/confirmacao?${params.toString()}`);
    }, 1800);
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1B3A2D]/40 backdrop-blur-sm z-50"
        onClick={onClose}
      />

      {/* Panel */}
      <aside className="fixed inset-y-0 right-0 w-full md:w-[480px] bg-white z-50 shadow-modal overflow-y-auto"
        style={{ borderTopLeftRadius: 20, borderBottomLeftRadius: 20 }}>
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#1B3A2D]">Confirmar Reserva</h2>
              <p className="text-sm text-gray-400 mt-1">{property.name}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <span className="material-symbols-outlined text-gray-500">close</span>
            </button>
          </div>

          {/* Stay summary */}
          <div className="bg-[#f9f9ff] p-5 rounded-xl mb-6 space-y-3 border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400 block mb-1">Check-in</span>
                <p className="font-serif text-lg font-bold text-[#1B3A2D]">{formatDateShort(checkIn)}</p>
              </div>
              <div className="w-px h-10 bg-gray-200" />
              <div className="flex-1">
                <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400 block mb-1">Check-out</span>
                <p className="font-serif text-lg font-bold text-[#1B3A2D]">{formatDateShort(checkOut)}</p>
              </div>
            </div>
            <div className="pt-2 border-t border-gray-100 flex justify-between items-center">
              <span className="text-sm text-gray-500">Duração total:</span>
              <span className="font-bold text-[#005ab4]">{nights} noite{nights !== 1 ? "s" : ""}</span>
            </div>
          </div>

          {/* Price breakdown */}
          <div className="space-y-3 mb-6">
            <h3 className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Resumo Financeiro</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">{formatCurrency(property.pricePerNight)} × {nights} noite{nights !== 1 ? "s" : ""}</span>
                <span className="font-semibold">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Taxa de limpeza</span>
                <span className="font-semibold">{formatCurrency(cleaning)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Taxa de serviço (8%)</span>
                <span className="font-semibold">{formatCurrency(service)}</span>
              </div>
            </div>
            <div className="flex justify-between items-baseline pt-3 border-t border-gray-100">
              <span className="font-serif text-xl font-bold text-[#1B3A2D]">TOTAL</span>
              <span className="font-serif text-2xl font-bold text-[#005ab4]">{formatCurrency(total)}</span>
            </div>
          </div>

          {/* Payment toggle */}
          <div className="mb-6">
            <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400 block mb-3">
              Opção de Pagamento
            </label>
            <div className="flex p-1 bg-gray-100 rounded-lg gap-1">
              {(["partial", "full"] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setForm((f) => ({ ...f, paymentType: type }))}
                  className={`flex-1 py-2.5 px-4 rounded-md text-sm font-semibold transition-all ${
                    form.paymentType === type
                      ? "bg-white shadow text-[#1B3A2D]"
                      : "text-gray-500 hover:text-[#1B3A2D]"
                  }`}
                >
                  {type === "partial" ? "Entrada Parcial" : "Valor Total"}
                </button>
              ))}
            </div>

            {form.paymentType === "partial" && (
              <div className="mt-4 p-4 rounded-xl bg-[#ffdbc9]/30 border border-[#ffdbc9]">
                <label className="block text-sm font-semibold text-[#964400] mb-2">
                  Valor de entrada (mínimo {formatCurrency(minEntry)})
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium text-sm">R$</span>
                  <input
                    type="number"
                    value={form.entryValue}
                    min={minEntry}
                    max={total}
                    onChange={(e) => setForm((f) => ({ ...f, entryValue: Number(e.target.value) }))}
                    className="w-full bg-white border border-[#ffdbc9] rounded-lg pl-10 pr-4 py-3 text-lg font-bold text-[#1B3A2D] focus:ring-2 focus:ring-[#964400] focus:outline-none"
                  />
                </div>
                <div className="mt-2 flex justify-between text-sm">
                  <span className="text-gray-500">Saldo restante:</span>
                  <span className="font-bold text-[#964400]">{formatCurrency(Math.max(0, total - form.entryValue))}</span>
                </div>
              </div>
            )}
          </div>

          {/* Guest form */}
          <div className="space-y-4 mb-8">
            <h3 className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Dados do Hóspede</h3>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1.5 ml-1">Nome completo *</label>
              <input
                type="text"
                placeholder="Como no documento"
                value={form.guestName}
                onChange={(e) => setForm((f) => ({ ...f, guestName: e.target.value }))}
                className="w-full bg-gray-50 border-0 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#1B3A2D] focus:bg-white transition-all outline-none text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1.5 ml-1">CPF *</label>
                <input
                  type="text"
                  placeholder="000.000.000-00"
                  value={form.guestCpf}
                  maxLength={14}
                  onChange={(e) => setForm((f) => ({ ...f, guestCpf: maskCPF(e.target.value) }))}
                  className="w-full bg-gray-50 border-0 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#1B3A2D] focus:bg-white transition-all outline-none text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1.5 ml-1">Telefone *</label>
                <input
                  type="text"
                  placeholder="(00) 00000-0000"
                  value={form.guestPhone}
                  maxLength={15}
                  onChange={(e) => setForm((f) => ({ ...f, guestPhone: maskPhone(e.target.value) }))}
                  className="w-full bg-gray-50 border-0 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#1B3A2D] focus:bg-white transition-all outline-none text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1.5 ml-1">E-mail *</label>
              <input
                type="email"
                placeholder="exemplo@email.com"
                value={form.guestEmail}
                onChange={(e) => setForm((f) => ({ ...f, guestEmail: e.target.value }))}
                className="w-full bg-gray-50 border-0 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#1B3A2D] focus:bg-white transition-all outline-none text-sm"
              />
            </div>
          </div>

          {/* CTA */}
          <div className="space-y-3 pb-4">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-[#bd5700] text-white py-4 rounded-xl font-bold text-base uppercase tracking-widest shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Processando...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined">check_circle</span>
                  Confirmar Reserva
                </>
              )}
            </button>
            <p className="text-center text-[10px] text-gray-400 italic leading-tight">
              Ao confirmar, o contrato será gerado automaticamente pelo sistema ERP e enviado ao seu e-mail.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
