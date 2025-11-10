// src/app/contato/sucesso/page.tsx
import Link from "next/link";

export const dynamic = "force-static";

export const metadata = {
  title: "Relato enviado",
  description: "Seu relato foi enviado com sucesso. Obrigado por compartilhar!",
};

export default function ContatoSucessoPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-16 text-center">
      <div className="mx-auto w-16 h-16 rounded-full bg-green-500/15 flex items-center justify-center">
        <span className="text-2xl">✅</span>
      </div>

      <h1 className="mt-6 text-3xl font-bold tracking-tight">Relato enviado!</h1>
      <p className="mt-3 text-zinc-400">
        Obrigado por compartilhar sua história. Eu vou ler com atenção e, se
        for aprovado, poderá virar um artigo no Paziam Dark.
      </p>

      <div className="mt-8 flex items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-lg bg-zinc-100 text-zinc-900 px-4 py-2 text-sm font-medium hover:opacity-90"
        >
          Voltar ao início
        </Link>
        <Link
          href="/artigos"
          className="rounded-lg border border-zinc-700 px-4 py-2 text-sm text-zinc-200 hover:bg-zinc-800/50"
        >
          Ler artigos
        </Link>
      </div>
    </main>
  );
}
