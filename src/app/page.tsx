import ArticleCard from "@/components/ArticleCard";
import { getArtigos, type Article } from "@/lib/api";

export const metadata = {
  title: "Paziam Dark — Mistérios, Lendas e Relatos",
  description:
    "Um blog onde o medo encontra a curiosidade. Histórias sombrias, lendas urbanas e mistérios que desafiam a razão.",
};

export default async function HomePage() {
  let artigos: Article[] = [];
  try {
    artigos = await getArtigos();
  } catch {
    artigos = [];
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 text-center">
      <h1 className="text-4xl font-bold mb-4">
        Bem-vindo ao{" "}
        <span className="text-zinc-400 font-semibold">Paziam Dark</span>
      </h1>
      <p className="text-zinc-400 max-w-2xl mx-auto mb-12">
        Um blog onde o medo encontra a curiosidade. Aqui você encontrará relatos,
        lendas e mistérios que atravessam o tempo e desafiam a razão. Das histórias
        sussurradas nas madrugadas aos enigmas que nunca foram resolvidos —
        mergulhe no desconhecido.
      </p>

      {artigos.length === 0 ? (
        <p className="text-zinc-500">Nenhum artigo publicado ainda.</p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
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
    </section>
  );
}

