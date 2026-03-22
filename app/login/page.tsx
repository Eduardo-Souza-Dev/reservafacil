"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getCurrentSession, loginByEmail } from "@/app/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const session = getCurrentSession();
    if (session?.email) {
      router.replace("/minhas-reservas");
    }
  }, [router]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      const success = loginByEmail(email);
      setLoading(false);

      if (!success) {
        setError("Conta não encontrada. Faça uma reserva para criar seu acesso automaticamente.");
        return;
      }

      router.push("/minhas-reservas");
    }, 450);
  }

  return (
    <main className="pt-28 pb-20 px-6 min-h-screen flex items-center justify-center">
      <section className="w-full max-w-md bg-white rounded-2xl shadow-card p-8 border border-gray-100">
        <span className="text-[#74777F] font-bold tracking-[0.2em] uppercase text-xs block mb-2">Acesso do cliente</span>
        <h1 className="font-serif text-3xl font-bold text-[#1275E2] mb-3">Entrar na conta</h1>
        <p className="text-sm text-gray-500 mb-6">
          Use o e-mail informado na sua reserva para acessar suas estadias e status de confirmação.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1.5 ml-1">E-mail</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@email.com"
              className="w-full bg-gray-50 border-0 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#1275E2] focus:bg-white transition-all outline-none text-sm"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#1275E2] text-white py-3.5 rounded-xl font-bold text-sm tracking-wide hover:scale-[1.01] transition-transform disabled:opacity-60"
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-gray-100">
          <p className="text-xs text-gray-500">
            Ainda não tem acesso? Faça sua reserva e o sistema cria sua conta automaticamente.
          </p>
          <Link href="/" className="inline-flex mt-3 text-sm font-bold text-[#1275E2] hover:underline">
            Escolher um imóvel
          </Link>
        </div>
      </section>
    </main>
  );
}
