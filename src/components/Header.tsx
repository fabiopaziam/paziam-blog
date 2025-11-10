// src/components/Header.tsx
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-zinc-900/90 backdrop-blur-sm border-b border-zinc-800">
      <div className="mx-auto max-w-6xl flex items-center justify-between px-6 py-4">
        {/* Logo / Título */}
        <Link href="/" className="text-xl font-bold text-white">
          <span className="text-zinc-100">Paziam</span>{" "}
          <span className="text-zinc-400">Dark</span>
        </Link>

        {/* Navegação */}
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/" className="text-zinc-300 hover:text-white transition-colors">
            Início
          </Link>
          <Link href="/artigos" className="text-zinc-300 hover:text-white transition-colors">
            Artigos
          </Link>
          <Link href="/relatos" className="text-zinc-300 hover:text-white transition-colors">
            Relatos
          </Link>
          <Link href="/sobre" className="text-zinc-300 hover:text-white transition-colors">
            Sobre
          </Link>
          <Link href="/contato" className="text-zinc-300 hover:text-white transition-colors">
            Contato
          </Link>
        </nav>
      </div>
    </header>
  );
}
