// src/app/artigos/page.tsx
import { getArtigos, type Article } from "@/lib/api";
import ArticleCard from "@/components/ArticleCard";
import Link from "next/link";

export const metadata = {
  title: "Artigos | Paziam Dark",
  description:
    "Todos os relatos publicados no Paziam Dark: lendas urbanas, fenômenos e histórias que desafiam a razão.",
};

export const dynamic = "force-dynamic";

export default async function ArtigosPage() {
  let artigos: Article[] = [];
  try {
    artigos = await getArtigos();
  } catch {
    artigos = [];
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Artigos</h1>
        <Link
          href="/artigos/novo"
          className="rounded-lg border border-zinc-700 bg-zinc-100 px-3 py-2 text-sm font-medium text-zinc-900 hover:opacity-90"
        >
          Novo artigo
        </Link>
      </div>

      {artigos.length === 0 ? (
        <p className="mt-8 text-zinc-400">Nenhum artigo encontrado.</p>
      ) : (
        <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {artigos.map((a) => (
            <ArticleCard
              key={a.slug}
              slug={a.slug}
              titulo={a.titulo}
              autor={a.autor}
              data={a.data}
              descricao={a.descricao}
              imagem={a.imagem}
            />
          ))}
        </div>
      )}
    </main>
  );
}
