"use client";

export default function MinhasReservasPage() {
  const reservas = [
    {
      id: "res-001",
      property: "Refúgio da Mantiqueira",
      location: "Campos do Jordão, SP",
      image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&q=80",
      checkIn: "15/04/2025",
      checkOut: "18/04/2025",
      nights: 3,
      total: "R$ 4.250,00",
      status: "confirmed",
    },
    {
      id: "res-002",
      property: "Villa Lago Azul",
      location: "Capitólio, MG",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&q=80",
      checkIn: "10/05/2025",
      checkOut: "15/05/2025",
      nights: 5,
      total: "R$ 18.250,00",
      status: "pending",
    },
    {
      id: "res-003",
      property: "Chalé Aurora Boreal",
      location: "São Bento do Sapucaí, SP",
      image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=400&q=80",
      checkIn: "22/03/2025",
      checkOut: "24/03/2025",
      nights: 2,
      total: "R$ 2.130,00",
      status: "cancelled",
    },
  ];

  const statusConfig = {
    confirmed: { label: "Confirmado", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
    pending: { label: "Pendente", color: "bg-amber-50 text-amber-700 border-amber-200" },
    cancelled: { label: "Cancelado", color: "bg-red-50 text-red-600 border-red-200" },
  };

  return (
    <main className="pt-28 pb-20 max-w-5xl mx-auto px-6">
      <div className="mb-10">
        <span className="text-[#964400] font-bold tracking-[0.2em] uppercase text-xs block mb-2">Sua conta</span>
        <h1 className="font-serif text-4xl font-bold text-[#1B3A2D]">Minhas Reservas</h1>
        <p className="text-gray-400 mt-2">Acompanhe todas as suas estadias e contratos.</p>
      </div>

      {reservas.length === 0 ? (
        <div className="text-center py-24 bg-white rounded-2xl shadow-card">
          <span className="material-symbols-outlined text-6xl text-gray-200 block mb-4">calendar_month</span>
          <p className="text-gray-400 text-lg font-serif">Você ainda não tem reservas</p>
          <a href="/" className="mt-6 inline-block bg-[#1B3A2D] text-white px-8 py-3 rounded-xl font-bold text-sm hover:scale-105 transition-transform">
            Explorar Imóveis
          </a>
        </div>
      ) : (
        <div className="flex flex-col gap-5 stagger-children">
          {reservas.map((r) => {
            const s = statusConfig[r.status as keyof typeof statusConfig];
            return (
              <div key={r.id} className="bg-white rounded-2xl shadow-card overflow-hidden flex flex-col sm:flex-row hover:-translate-y-1 transition-transform">
                <div className="w-full sm:w-48 h-40 sm:h-auto overflow-hidden flex-shrink-0">
                  <img src={r.image} alt={r.property} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start flex-wrap gap-2 mb-2">
                      <h3 className="font-serif text-xl font-bold text-[#1B3A2D]">{r.property}</h3>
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
                        <span className="material-symbols-outlined text-[16px]">login</span>
                        Check-in: <strong className="text-gray-700">{r.checkIn}</strong>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[16px]">logout</span>
                        Check-out: <strong className="text-gray-700">{r.checkOut}</strong>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[16px]">nights_stay</span>
                        {r.nights} noite{r.nights !== 1 ? "s" : ""}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-5 pt-4 border-t border-gray-100">
                    <span className="font-serif font-bold text-[#005ab4] text-lg">{r.total}</span>
                    <div className="flex gap-2">
                      <button className="flex items-center gap-1 text-xs font-bold text-gray-500 hover:text-[#005ab4] transition-colors px-3 py-2 rounded-lg hover:bg-blue-50">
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
