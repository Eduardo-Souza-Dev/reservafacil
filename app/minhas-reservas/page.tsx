"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getCurrentSession, getReservations, getUsers, logout } from "@/app/lib/auth";
import { formatCurrency, formatDate } from "@/app/lib/utils";
import { PROPERTIES } from "@/app/data/properties";
import { Reservation } from "@/app/types";

export default function MinhasReservasPage() {
  const [ready, setReady] = useState(false);
  const [email, setEmail] = useState<string | null>(null);
  const [displayName, setDisplayName] = useState<string>("");
  const [reservas, setReservas] = useState<Reservation[]>([]);

  useEffect(() => {
    const session = getCurrentSession();
    if (!session?.email) {
      setReady(true);
      return;
    }

    const normalizedEmail = session.email.toLowerCase();
    setEmail(normalizedEmail);

    const user = getUsers().find((u) => u.email.toLowerCase() === normalizedEmail);
    setDisplayName(user?.name ?? normalizedEmail);

    const userReservations = getReservations().filter(
      (reservation) => reservation.guestEmail.toLowerCase() === normalizedEmail
    );
    setReservas(userReservations);
    setReady(true);
  }, []);

  const statusConfig = {
    confirmed: { label: "Confirmado", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
    pending: { label: "Aguardando ERP", color: "bg-amber-50 text-amber-700 border-amber-200" },
    cancelled: { label: "Cancelado", color: "bg-red-50 text-red-600 border-red-200" },
  };

  const reservasView = useMemo(() => {
    return reservas.map((r) => {
      const property = PROPERTIES.find((p) => p.id === r.propertyId);
      return {
        ...r,
        propertyName: property?.name ?? r.propertyName,
        location: property?.location ?? "Localização não disponível",
        image: property?.images?.[0] ?? "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&q=80",
        checkInFormatted: formatDate(new Date(r.checkIn)),
        checkOutFormatted: formatDate(new Date(r.checkOut)),
        totalFormatted: formatCurrency(r.totalValue),
      };
    });
  }, [reservas]);

  if (!ready) {
    return (
      <main className="pt-28 pb-20 max-w-5xl mx-auto px-6">
        <p className="text-gray-500">Carregando suas reservas...</p>
      </main>
    );
  }

  if (!email) {
    return (
      <main className="pt-28 pb-20 max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-2xl shadow-card p-10 border border-gray-100 text-center">
          <span className="material-symbols-outlined text-6xl text-gray-200 block mb-4">lock</span>
          <h1 className="font-serif text-3xl font-bold text-[#1275E2] mb-2">Faça login para ver suas reservas</h1>
          <p className="text-gray-500 mb-6">
            Entre com o e-mail usado na reserva. O acesso da conta e criado automaticamente no primeiro pedido.
          </p>
          <Link href="/login" className="inline-flex bg-[#1275E2] text-white px-8 py-3 rounded-xl font-bold text-sm">
            Entrar
          </Link>
        </div>
      </main>
    );
  }

  function handleLogout() {
    logout();
    window.location.href = "/login";
  }

  return (
    <main className="pt-28 pb-20 max-w-5xl mx-auto px-6">
      <div className="mb-10">
        <span className="text-[#74777F] font-bold tracking-[0.2em] uppercase text-xs block mb-2">Sua conta</span>
        <h1 className="font-serif text-4xl font-bold text-[#1275E2]">Minhas Reservas</h1>
        <p className="text-gray-400 mt-2">Acompanhe todas as suas estadias e contratos, {displayName.split(" ")[0]}.</p>
        <button
          onClick={handleLogout}
          className="mt-4 inline-flex text-xs font-bold uppercase tracking-wider text-[#1275E2] hover:text-[#74777F]"
        >
          Sair da conta
        </button>
      </div>

      {reservasView.length === 0 ? (
        <div className="text-center py-24 bg-white rounded-2xl shadow-card">
          <span className="material-symbols-outlined text-6xl text-gray-200 block mb-4">calendar_month</span>
          <p className="text-gray-400 text-lg font-serif">Você ainda não tem reservas</p>
          <Link href="/" className="mt-6 inline-block bg-[#1275E2] text-white px-8 py-3 rounded-xl font-bold text-sm hover:scale-105 transition-transform">
            Explorar Imóveis
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-5 stagger-children">
          {reservasView.map((r) => {
            const s = statusConfig[r.status as keyof typeof statusConfig];
            return (
              <div key={r.id} className="bg-white rounded-2xl shadow-card overflow-hidden flex flex-col sm:flex-row hover:-translate-y-1 transition-transform">
                <div className="w-full sm:w-48 h-40 sm:h-auto overflow-hidden flex-shrink-0">
                  <img src={r.image} alt={r.propertyName} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start flex-wrap gap-2 mb-2">
                      <h3 className="font-serif text-xl font-bold text-[#1275E2]">{r.propertyName}</h3>
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${s.color}`}>
                        {s.label}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm flex items-center gap-1 mb-4">
                      <span className="material-symbols-outlined text-xs">location_on</span>
                      {r.location}
                    </p>
                    <div className="flex flex-wrap gap-5 text-sm text-gray-500">
                      <span className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[16px]">calendar_month</span>
                        Check-in: <strong className="text-gray-700">{r.checkInFormatted}</strong>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[16px]">event_available</span>
                        Check-out: <strong className="text-gray-700">{r.checkOutFormatted}</strong>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[16px]">nights_stay</span>
                        {r.nights} noite{r.nights !== 1 ? "s" : ""}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-5 pt-4 border-t border-gray-100">
                    <span className="font-serif font-bold text-[#1275E2] text-lg">{r.totalFormatted}</span>
                    <div className="flex gap-2">
                      <button className="flex items-center gap-1 text-xs font-bold text-gray-500 hover:text-[#1275E2] transition-colors px-3 py-2 rounded-lg hover:bg-blue-50">
                        <span className="material-symbols-outlined text-[16px]">description</span>
                        Contrato
                      </button>
                      {r.status !== "cancelled" && (
                        <button className="flex items-center gap-1 text-xs font-bold text-gray-500 hover:text-red-500 transition-colors px-3 py-2 rounded-lg hover:bg-red-50">
                          <span className="material-symbols-outlined text-[16px]">cancel</span>
                          Cancelar
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
