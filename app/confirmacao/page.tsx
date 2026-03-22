"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { formatCurrency, formatDateLong } from "@/app/lib/utils";

function ConfirmacaoContent() {
  const params = useSearchParams();

  const propertyName = params.get("property") || "Imóvel";
  const checkIn = params.get("checkIn") ? new Date(params.get("checkIn")!) : new Date();
  const checkOut = params.get("checkOut") ? new Date(params.get("checkOut")!) : new Date();
  const nights = parseInt(params.get("nights") || "1");
  const total = parseFloat(params.get("total") || "0");
  const entry = parseFloat(params.get("entry") || "0");
  const remaining = total - entry;
  const guestName = params.get("guest") || "";
  const paymentType = params.get("paymentType") || "full";

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-20 relative">
      {/* Toast */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[9998] flex items-center gap-3 bg-[#1B3A2D] text-white px-6 py-3.5 rounded-full shadow-xl animate-slide-down">
        <span className="material-symbols-outlined text-[#C9A84C]"
          style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
        <span className="text-sm font-semibold tracking-wide">✅ Reserva enviada ao sistema ERP com sucesso!</span>
      </div>

      {/* Success icon */}
      <div className="text-center mb-12 animate-fade-up">
        <div className="inline-flex items-center justify-center w-28 h-28 mb-8 relative">
          <div className="absolute inset-0 bg-[#ffdbc9] rounded-full opacity-30 scale-125" />
          <svg className="w-24 h-24" viewBox="0 0 52 52">
            <circle className="stroke-[#1B3A2D] opacity-10" cx="26" cy="26" fill="none" r="25" strokeWidth="2" />
            <path
              className="animate-check stroke-[#1B3A2D]"
              d="M14.1 27.2l7.1 7.2 16.7-16.8"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
            />
          </svg>
        </div>
        <h1 className="font-serif text-4xl md:text-6xl font-bold text-[#1B3A2D] tracking-tight mb-3">
          Reserva Confirmada! 🎉
        </h1>
        {guestName && (
          <p className="text-gray-500 text-lg">Olá, <span className="font-semibold text-[#1B3A2D]">{guestName}</span>! Sua viagem foi reservada com sucesso.</p>
        )}
      </div>

      {/* Summary Cards */}
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Main card */}
        <div className="md:col-span-8 bg-white rounded-2xl p-8 shadow-card relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-[#ffdbc9]/20 rounded-bl-full -mr-10 -mt-10" />

          <div className="relative z-10 flex flex-col gap-7">
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#964400] font-extrabold block mb-2">
                Destino Escolhido
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#1B3A2D]">{propertyName}</h2>
            </div>

            <div className="grid grid-cols-2 gap-6 border-t border-gray-100 pt-6">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1">Check-in</span>
                <p className="font-serif text-xl font-bold text-[#1B3A2D]">{formatDateLong(checkIn)}</p>
                <p className="text-sm text-gray-400">A partir das 14:00</p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1">Check-out</span>
                <p className="font-serif text-xl font-bold text-[#1B3A2D]">{formatDateLong(checkOut)}</p>
                <p className="text-sm text-gray-400">Até as 12:00</p>
              </div>
            </div>

            <div className="flex items-center justify-between bg-gray-50 rounded-xl px-5 py-3">
              <span className="text-gray-500 text-sm">Duração total:</span>
              <span className="font-bold text-[#005ab4]">{nights} noite{nights !== 1 ? "s" : ""}</span>
            </div>

            {/* ERP notice */}
            <div className="bg-[#f0f7ff] rounded-xl p-5 flex items-start gap-4 border border-blue-100">
              <div className="p-2 bg-[#005ab4] rounded-lg flex-shrink-0">
                <span className="material-symbols-outlined text-white text-[18px]">description</span>
              </div>
              <div>
                <p className="text-sm font-bold text-[#005ab4] mb-1">Contrato sendo gerado automaticamente</p>
                <p className="text-xs text-gray-500 leading-relaxed">
                  O sistema ERP está processando seu contrato digital. Você receberá o documento por e-mail em instantes para assinatura.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Financial card */}
        <div className="md:col-span-4 flex flex-col gap-4">
          <div className="bg-[#1B3A2D] text-white rounded-2xl p-8 shadow-lg flex flex-col gap-6">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C9A84C] font-bold block">
              Resumo Financeiro
            </span>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-white/60 text-sm">Valor {paymentType === "full" ? "Pago" : "Entrada"}</span>
                <span className="text-2xl font-serif font-bold text-[#C9A84C]">{formatCurrency(entry)}</span>
              </div>
              {paymentType === "partial" && remaining > 0 && (
                <>
                  <div className="w-full h-px bg-white/10" />
                  <div className="flex justify-between items-center">
                    <span className="text-white/60 text-sm">Saldo Restante</span>
                    <span className="text-lg font-semibold text-white">{formatCurrency(remaining)}</span>
                  </div>
                </>
              )}
              <div className="w-full h-px bg-white/10" />
              <div className="flex justify-between items-center">
                <span className="text-white/60 text-sm">Total da Reserva</span>
                <span className="text-lg font-semibold text-white">{formatCurrency(total)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#C9A84C] text-[18px]"
                style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              <span className="text-xs font-semibold text-white/80 uppercase tracking-wider">Pagamento Aprovado</span>
            </div>

            <Link
              href="/minhas-reservas"
              className="w-full bg-[#C9A84C] text-[#1B3A2D] py-4 rounded-xl font-bold text-sm tracking-wide hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
            >
              Ver Minhas Reservas
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>

          <Link
            href="/"
            className="bg-white rounded-2xl p-5 shadow-card flex items-center gap-3 hover:-translate-y-1 transition-transform group"
          >
            <span className="material-symbols-outlined text-[#964400]">home</span>
            <span className="text-sm font-semibold text-gray-600 group-hover:text-[#1B3A2D]">Explorar mais imóveis</span>
            <span className="material-symbols-outlined text-gray-300 text-sm ml-auto">arrow_forward</span>
          </Link>
        </div>
      </div>

      {/* Support */}
      <p className="mt-12 text-gray-400 text-sm flex items-center gap-2">
        Alguma dúvida?{" "}
        <a href="#" className="text-[#005ab4] font-bold hover:underline">
          Fale com nosso Concierge
        </a>
        <span className="material-symbols-outlined text-sm">chat_bubble</span>
      </p>
    </main>
  );
}

export default function ConfirmacaoPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-screen"><p>Carregando...</p></div>}>
      <ConfirmacaoContent />
    </Suspense>
  );
}
