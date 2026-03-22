"use client";

import { useState } from "react";
import { OWNER_RESERVATIONS } from "@/app/data/properties";

const statusConfig = {
  confirmed: { label: "Confirmado", color: "bg-emerald-50 text-emerald-700" },
  pending: { label: "Pendente", color: "bg-amber-50 text-amber-700" },
  cancelled: { label: "Cancelado", color: "bg-red-50 text-red-500" },
};

const chartData = [
  { month: "JAN", pct: 38 },
  { month: "FEV", pct: 55 },
  { month: "MAR", pct: 62 },
  { month: "ABR", pct: 90 },
  { month: "MAI", pct: 44 },
  { month: "JUN", pct: 70 },
  { month: "JUL", pct: 82 },
  { month: "AGO", pct: 75 },
];

export default function ProprietarioPage() {
  const [search, setSearch] = useState("");

  const filtered = OWNER_RESERVATIONS.filter(
    (r) =>
      r.guest.toLowerCase().includes(search.toLowerCase()) ||
      r.property.toLowerCase().includes(search.toLowerCase())
  );

  const summaryCards = [
    {
      icon: "payments",
      label: "Recebido este mês",
      value: "R$ 14.850,00",
      sub: "",
      accent: "text-[#005ab4]",
      badge: "+12%",
      border: "border-l-4 border-[#005ab4]",
    },
    {
      icon: "calendar_month",
      label: "Reservas Ativas",
      value: "18 Estadias",
      sub: "",
      accent: "text-[#964400]",
      badge: null,
      border: "",
    },
    {
      icon: "key",
      label: "Próximo Check-in",
      value: "Hoje, 14:00",
      sub: "Chalé das Nuvens",
      accent: "text-[#465f89]",
      badge: null,
      border: "",
    },
    {
      icon: "pending_actions",
      label: "Valor Pendente",
      value: "R$ 5.120,00",
      sub: "3 reservas",
      accent: "text-[#964400]",
      badge: null,
      border: "border-l-4 border-[#964400]",
    },
  ];

  return (
    <main className="max-w-7xl mx-auto px-6 pt-32 pb-24">
      {/* Header */}
      <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-[#964400] font-bold uppercase tracking-[0.2em] text-xs mb-2">Painel de Controle</p>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#1B3A2D] tracking-tight">Olá, Ricardo Silva</h1>
          <p className="text-gray-400 mt-2 flex items-center gap-2 text-sm">
            <span className="material-symbols-outlined text-sm">domain</span>
            Gerenciando 4 propriedades em Florianópolis & Gramado
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[#1B3A2D] text-white px-6 py-3 rounded-xl font-semibold text-sm hover:scale-[1.02] transition-transform">
          <span className="material-symbols-outlined text-[18px]">add_home</span>
          Novo Imóvel
        </button>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12 stagger-children">
        {summaryCards.map((card) => (
          <div key={card.label} className={`bg-white p-6 rounded-2xl shadow-card ${card.border}`}>
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2.5 rounded-xl bg-gray-50`}>
                <span className={`material-symbols-outlined ${card.accent}`}>{card.icon}</span>
              </div>
              {card.badge && (
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-full">
                  {card.badge}
                </span>
              )}
            </div>
            <p className="text-gray-400 text-xs uppercase tracking-wider font-bold mb-1">{card.label}</p>
            <p className={`text-2xl font-serif font-bold ${card.accent}`}>{card.value}</p>
            {card.sub && <p className="text-xs text-gray-400 mt-0.5">{card.sub}</p>}
          </div>
        ))}
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart */}
        <div className="lg:col-span-1 bg-white p-8 rounded-2xl shadow-card">
          <div className="flex justify-between items-center mb-8">
            <h2 className="font-serif text-xl font-bold text-[#1B3A2D]">Desempenho Anual</h2>
            <button className="text-gray-400 hover:text-gray-600">
              <span className="material-symbols-outlined">more_vert</span>
            </button>
          </div>
          <div className="flex items-end justify-between h-44 gap-1.5 mb-4">
            {chartData.map((item) => (
              <div key={item.month} className="flex flex-col items-center gap-1.5 flex-1">
                <div
                  className="w-full rounded-t-lg transition-all duration-500 hover:bg-[#1B3A2D] cursor-pointer"
                  style={{
                    height: `${item.pct}%`,
                    backgroundColor: item.month === "ABR" ? "#1B3A2D" : "#e2eeea",
                  }}
                />
                <span className={`text-[9px] font-bold uppercase ${item.month === "ABR" ? "text-[#1B3A2D]" : "text-gray-300"}`}>
                  {item.month}
                </span>
              </div>
            ))}
          </div>
          <div className="pt-5 border-t border-gray-100">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-500">Ocupação Média</span>
              <span className="font-bold text-[#1B3A2D]">72%</span>
            </div>
            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
              <div className="bg-[#1B3A2D] h-full rounded-full" style={{ width: "72%" }} />
            </div>
          </div>
        </div>

        {/* Reservations Table */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-card">
          <div className="flex justify-between items-center mb-7 flex-wrap gap-3">
            <h2 className="font-serif text-xl font-bold text-[#1B3A2D]">Reservas Recentes</h2>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[18px]">search</span>
              <input
                className="pl-9 pr-4 py-2 bg-gray-50 border-0 rounded-lg text-sm w-44 focus:ring-2 focus:ring-[#1B3A2D] outline-none"
                placeholder="Filtrar..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-separate border-spacing-y-2">
              <thead>
                <tr className="text-[10px] text-gray-400 uppercase tracking-widest">
                  <th className="pb-2 font-bold pl-3">Hóspede</th>
                  <th className="pb-2 font-bold text-center">Datas</th>
                  <th className="pb-2 font-bold text-center hidden sm:table-cell">Noites</th>
                  <th className="pb-2 font-bold">Valor</th>
                  <th className="pb-2 font-bold text-center">Status</th>
                  <th className="pb-2 font-bold text-right pr-3">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => {
                  const s = statusConfig[r.status];
                  return (
                    <tr key={r.id} className="bg-gray-50 hover:bg-white transition-colors rounded-xl">
                      <td className="p-3 rounded-l-xl">
                        <p className="font-bold text-sm text-[#1B3A2D]">{r.guest}</p>
                        <p className="text-[10px] text-gray-400">{r.property}</p>
                      </td>
                      <td className="p-3 text-center text-xs text-gray-500 whitespace-nowrap">
                        {r.checkIn} - {r.checkOut}
                      </td>
                      <td className="p-3 text-center text-sm hidden sm:table-cell">{r.nights}</td>
                      <td className="p-3 font-semibold text-sm">{r.value}</td>
                      <td className="p-3 text-center">
                        <span className={`text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full ${s.color}`}>
                          {s.label}
                        </span>
                      </td>
                      <td className="p-3 rounded-r-xl text-right">
                        <div className="flex justify-end gap-1">
                          <button className="p-1.5 rounded-lg text-gray-400 hover:text-[#005ab4] hover:bg-blue-50 transition-colors" title="Ver Contrato">
                            <span className="material-symbols-outlined text-[18px]">description</span>
                          </button>
                          <button className="p-1.5 rounded-lg text-gray-400 hover:text-[#964400] hover:bg-[#ffdbc9]/40 transition-colors" title="Enviar Lembrete">
                            <span className="material-symbols-outlined text-[18px]">notifications</span>
                          </button>
                          {r.status !== "cancelled" && (
                            <button className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors" title="Cancelar">
                              <span className="material-symbols-outlined text-[18px]">cancel</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
