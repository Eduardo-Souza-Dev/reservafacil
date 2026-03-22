"use client";

import { useState, useMemo } from "react";
import PropertyCard from "./components/PropertyCard";
import { PROPERTIES } from "./data/properties";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [guestsFilter, setGuestsFilter] = useState("");

  const filtered = useMemo(() => {
    return PROPERTIES.filter((p) => {
      const matchSearch =
        !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.location.toLowerCase().includes(search.toLowerCase());
      const matchGuests =
        !guestsFilter || p.guests >= parseInt(guestsFilter);
      return matchSearch && matchGuests;
    });
  }, [search, guestsFilter]);

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative h-[720px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80"
            alt="Paisagem rural de luxo"
            className="w-full h-full object-cover brightness-[0.65]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1275E2]/20 via-transparent to-[#1275E2]/40" />
        </div>

        <div className="relative z-10 w-full max-w-5xl px-6 text-center">
          <span className="inline-block text-[#5F78A3] text-xs font-bold uppercase tracking-[0.3em] mb-6 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
            Curadoria premium de propriedades rurais
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8 tracking-tight text-white drop-shadow-xl leading-[1.1]">
            Sua proxima escapada<br />comeca aqui
          </h1>

          {/* Search Bar */}
          <div className="bg-white/95 backdrop-blur-xl p-4 md:p-5 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-3 items-center">
            <div className="flex-1 w-full text-left">
              <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1 ml-2">
                Localizacao
              </label>
              <div className="flex items-center bg-gray-50 rounded-xl px-4 py-3">
                <span className="material-symbols-outlined text-[#1275E2] mr-2 text-[20px]">location_on</span>
                <input
                  className="bg-transparent border-none focus:ring-0 text-gray-800 placeholder:text-gray-400 w-full text-sm outline-none"
                  placeholder="Para onde voce vai?"
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
            <div className="w-full md:w-40 text-left">
              <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1 ml-2">
                Hospedes
              </label>
              <div className="flex items-center bg-gray-50 rounded-xl px-4 py-3">
                <span className="material-symbols-outlined text-[#1275E2] mr-2 text-[20px]">group</span>
                <input
                  className="bg-transparent border-none focus:ring-0 text-gray-800 placeholder:text-gray-400 w-full text-sm outline-none"
                  placeholder="Minimo"
                  type="number"
                  min={1}
                  value={guestsFilter}
                  onChange={(e) => setGuestsFilter(e.target.value)}
                />
              </div>
            </div>
            <button className="w-full md:w-auto bg-[#1275E2] text-white px-8 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform shadow-lg text-sm">
              <span className="material-symbols-outlined text-[20px]">search</span>
              Buscar
            </button>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-14 gap-6">
          <div>
            <span className="text-[#74777F] font-bold tracking-[0.2em] uppercase text-xs mb-3 block">
              Curadoria GestorNow
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#1275E2] leading-tight">
              Refugios exclusivos<br />selecionados para voce
            </h2>
          </div>
          <p className="text-gray-400 max-w-xs text-right italic font-serif hidden md:block">
            A calma do campo com a sofisticacao que voce merece.
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <span className="material-symbols-outlined text-5xl text-gray-300 block mb-4">search_off</span>
            <p className="text-gray-400 text-lg">Nenhum imovel encontrado com esses criterios.</p>
            <button
              onClick={() => { setSearch(""); setGuestsFilter(""); }}
              className="mt-4 text-[#1275E2] font-semibold hover:underline"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children">
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </section>

      {/* Newsletter */}
      {/* <section className="bg-[#1275E2] my-8 py-20 px-6 rounded-3xl max-w-7xl mx-auto flex flex-col items-center text-center">
        <span className="text-[#5F78A3] text-xs font-bold uppercase tracking-[0.3em] mb-4">Fique por dentro</span>
        <h2 className="text-4xl font-serif font-bold text-white mb-4">
          Receba ofertas exclusivas por e-mail
        </h2>
        <p className="text-white/60 mb-10 max-w-md">
          Assine nossa newsletter e receba curadorias semanais de propriedades rurais de alto padrao.
        </p>
        <div className="flex flex-col md:flex-row gap-3 w-full max-w-md">
          <input
            className="bg-white/10 border border-white/20 rounded-xl px-6 py-4 text-white placeholder:text-white/40 focus:ring-1 focus:ring-[#5F78A3] w-full outline-none backdrop-blur-sm"
            placeholder="Seu melhor e-mail"
            type="email"
          />
          <button className="bg-[#5F78A3] text-[#1275E2] px-8 py-4 rounded-xl font-bold whitespace-nowrap hover:scale-105 transition-transform hover:bg-[#748CB5]">
            Inscrever-se
          </button>
        </div>
      </section> */}
    </main>
  );
}

