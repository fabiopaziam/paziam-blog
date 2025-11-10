// src/app/artigos/[slug]/page.tsx
import { getArtigos } from "@/lib/api";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

/* ------------------------------------------------------------------
   1) Gera estaticamente alguns slugs do JSON local (SSG demonstrativo)
   ------------------------------------------------------------------ */
export async function generateStaticParams() {
  try {
    const { default: locais } = await import("@/data/artigos.json");
    return (locais ?? []).slice(0, 3).map((a: any) => ({ slug: a.slug }));
  } catch {
    return [];
  }
}

/* ------------------------------------------------------------------
   2) SEO dinâmico (title + description + OpenGraph + Twitter)
   ------------------------------------------------------------------ */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const artigos = await getArtigos();
  const artigo = artigos.find((a) => a.slug === slug);

  if (!artigo) {
    return {
      title: "Artigo não encontrado | Paziam Dark",
      description: "O conteúdo solicitado não foi localizado.",
    };
  }

  const title = `${artigo.titulo} | Paziam Dark`;
  const description = artigo.descricao ?? artigo.conteudo.slice(0, 140);

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      images: artigo.imagem ? [{ url: artigo.imagem }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: artigo.imagem ? [artigo.imagem] : undefined,
    },
  };
}

/* ------------------------------------------------------------------
   3) Página do artigo individual (conteúdo renderizado)
   ------------------------------------------------------------------ */
export default async function ArtigoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artigos = await getArtigos();
  const artigo = artigos.find((a) => a.slug === slug);

  if (!artigo) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-white">Artigo não encontrado</h1>
        <Link
          href="/"
          className="mt-4 inline-block text-zinc-400 hover:text-zinc-100"
        >
          ← Voltar para a home
        </Link>
      </section>
    );
  }

  const dataFmt = new Date(artigo.data).toLocaleDateString("pt-BR", {
    timeZone: "UTC",
  });

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 text-zinc-100">
      <h1 className="text-3xl font-bold tracking-tight text-white">
        {artigo.titulo}
      </h1>
      <p className="mt-2 text-sm text-zinc-400">
        Por {artigo.autor} — {dataFmt}
      </p>

      {/* Imagem de capa */}
      {artigo.imagem && (
        <div className="relative mx-auto mt-6 aspect-video w-full max-w-2xl overflow-hidden rounded-xl shadow-lg shadow-black/30">
          <Image
            src={artigo.imagem}
            alt={artigo.titulo}
            fill
            sizes="(max-width: 768px) 100vw, 672px"
            className="object-cover"
            priority={false}
          />
        </div>
      )}

      {/* Conteúdo principal */}
      <div className="mt-8 max-w-none text-zinc-200 leading-relaxed whitespace-pre-line">
        {artigo.conteudo}
      </div>

      {/* Link voltar */}
      <div className="mt-10">
        <Link
          href="/"
          className="text-zinc-400 hover:text-white transition-colors"
        >
          ← Voltar para a home
        </Link>
      </div>
    </article>
  );
}

