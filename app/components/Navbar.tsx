"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Imóveis" },
  { href: "/minhas-reservas", label: "Minhas Reservas" },
  { href: "/proprietario", label: "Área do Proprietário" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-[#F5EDD6]/85 backdrop-blur-md shadow-[0_4px_24px_rgba(27,58,45,0.08)]">
      <nav className="flex justify-between items-center px-6 md:px-8 py-4 max-w-7xl mx-auto">
        {/* Logo */}
        <Link href="/" className="text-2xl font-serif font-bold text-[#1B3A2D] tracking-tight hover:text-[#C9A84C] transition-colors">
          ReservaFácil
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-sans text-sm tracking-wide uppercase transition-all duration-200 hover:scale-105 ${
                  active
                    ? "text-[#C9A84C] font-semibold border-b-2 border-[#C9A84C] pb-1"
                    : "text-[#1B3A2D] hover:text-[#C9A84C]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden md:block bg-[#1B3A2D] text-[#F5EDD6] px-6 py-2.5 rounded-lg font-semibold text-sm hover:scale-105 transition-transform active:scale-95">
            Entrar
          </button>
          {/* Hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-[#1B3A2D]"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="material-symbols-outlined">{menuOpen ? "close" : "menu"}</span>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#F5EDD6] border-t border-[#1B3A2D]/10 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-sans text-sm uppercase tracking-wide text-[#1B3A2D] font-semibold py-2 border-b border-[#1B3A2D]/10"
            >
              {link.label}
            </Link>
          ))}
          <button className="bg-[#1B3A2D] text-[#F5EDD6] px-6 py-3 rounded-lg font-semibold text-sm mt-2">
            Entrar
          </button>
        </div>
      )}
    </header>
  );
}
