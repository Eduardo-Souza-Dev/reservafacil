"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getCurrentSession, getUsers, logout } from "@/app/lib/auth";

const navLinks = [
  { href: "/", label: "Imoveis" },
  { href: "/minhas-reservas", label: "Minhas Reservas" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    const session = getCurrentSession();
    if (!session?.email) {
      setUserName(null);
      return;
    }

    const user = getUsers().find((u) => u.email.toLowerCase() === session.email.toLowerCase());
    setUserName(user?.name ?? session.email);
  }, [pathname]);

  function handleLogout() {
    logout();
    setUserName(null);
    setMenuOpen(false);
  }

  return (
    <header className="fixed top-0 w-full z-50 bg-[#FEFEFE]/85 backdrop-blur-md shadow-[0_4px_24px_rgba(18,117,226,0.08)]">
      <nav className="flex justify-between items-center px-6 md:px-8 py-4 max-w-7xl mx-auto">
        {/* Logo */}
        <Link href="/" className="text-2xl font-serif font-bold text-[#1275E2] tracking-tight hover:text-[#5F78A3] transition-colors">
          GestorNow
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
                    ? "text-[#5F78A3] font-semibold border-b-2 border-[#5F78A3] pb-1"
                    : "text-[#1275E2] hover:text-[#5F78A3]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          {userName ? (
            <>
              <Link
                href="/minhas-reservas"
                className="hidden md:inline-flex bg-[#1275E2] text-[#FEFEFE] px-6 py-2.5 rounded-lg font-semibold text-sm hover:scale-105 transition-transform active:scale-95"
              >
                Minha conta
              </Link>
              <button
                onClick={handleLogout}
                className="hidden md:inline-flex px-4 py-2.5 rounded-lg font-semibold text-sm text-[#1275E2] hover:bg-[#1275E2]/10 transition-colors"
              >
                Sair
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="hidden md:inline-flex bg-[#1275E2] text-[#FEFEFE] px-6 py-2.5 rounded-lg font-semibold text-sm hover:scale-105 transition-transform active:scale-95"
            >
              Entrar
            </Link>
          )}
          {/* Hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-[#1275E2]"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="material-symbols-outlined">{menuOpen ? "close" : "menu"}</span>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#FEFEFE] border-t border-[#1275E2]/10 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-sans text-sm uppercase tracking-wide text-[#1275E2] font-semibold py-2 border-b border-[#1275E2]/10"
            >
              {link.label}
            </Link>
          ))}
          {userName ? (
            <button
              onClick={handleLogout}
              className="bg-[#1275E2] text-[#FEFEFE] px-6 py-3 rounded-lg font-semibold text-sm mt-2 text-center"
            >
              Sair
            </button>
          ) : (
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="bg-[#1275E2] text-[#FEFEFE] px-6 py-3 rounded-lg font-semibold text-sm mt-2 text-center"
            >
              Entrar
            </Link>
          )}
        </div>
      )}
    </header>
  );
}

