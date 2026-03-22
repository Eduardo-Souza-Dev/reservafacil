import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1B3A2D] w-full pt-16 pb-8 mt-auto">
      <div className="flex flex-col items-center gap-8 px-6 max-w-7xl mx-auto">
        <div className="text-2xl font-serif text-[#C9A84C] font-bold">ReservaFácil</div>
        <p className="text-[#F5EDD6]/60 text-sm text-center max-w-md">
          A plataforma premium de reserva de chácaras e casas de temporada com gestão integrada ao seu ERP.
        </p>
        <div className="flex flex-wrap justify-center gap-8">
          {["Sobre Nós", "Termos de Uso", "Privacidade", "Contato"].map((item) => (
            <Link
              key={item}
              href="#"
              className="text-[#F5EDD6]/70 hover:text-[#C9A84C] font-sans text-sm tracking-wide uppercase transition-all hover:underline"
            >
              {item}
            </Link>
          ))}
        </div>
        <div className="flex gap-4">
          {["public", "share", "mail"].map((icon) => (
            <button
              key={icon}
              className="text-[#F5EDD6]/50 hover:text-[#C9A84C] transition-colors p-2 rounded-full hover:bg-white/5"
            >
              <span className="material-symbols-outlined">{icon}</span>
            </button>
          ))}
        </div>
        <div className="w-full h-px bg-[#F5EDD6]/10" />
        <p className="text-[#F5EDD6]/40 text-xs font-sans tracking-widest uppercase">
          © {new Date().getFullYear()} ReservaFácil. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
