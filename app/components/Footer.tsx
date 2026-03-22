import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1275E2] w-full pt-16 pb-8 mt-auto">
      <div className="flex flex-col items-center gap-8 px-6 max-w-7xl mx-auto">
        <div className="text-2xl font-serif text-[#5F78A3] font-bold">GestorNow</div>

        <div className="flex flex-wrap justify-center gap-8">
          {["Sobre Nos", "Termos de Uso", "Privacidade", "Contato"].map((item) => (
            <Link
              key={item}
              href="#"
              className="text-[#FEFEFE]/70 hover:text-[#5F78A3] font-sans text-sm tracking-wide uppercase transition-all hover:underline"
            >
              {item}
            </Link>
          ))}
        </div>
        <div className="flex gap-4">
          {["public", "share", "mail"].map((icon) => (
            <button
              key={icon}
              className="text-[#FEFEFE]/50 hover:text-[#5F78A3] transition-colors p-2 rounded-full hover:bg-white/5"
            >
              <span className="material-symbols-outlined">{icon}</span>
            </button>
          ))}
        </div>
        <div className="w-full h-px bg-[#FEFEFE]/10" />
        <p className="text-[#FEFEFE]/40 text-xs font-sans tracking-widest uppercase">
          (c) {new Date().getFullYear()} GestorNow. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

