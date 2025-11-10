// src/components/ArticleCard.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

type Props = {
  slug: string;
  titulo: string;
  autor: string;
  data: string;            // ISO
  descricao?: string;
  imagem?: string;
};

export default function ArticleCard({
  slug,
  titulo,
  autor,
  data,
  descricao,
  imagem,
}: Props) {
  const [imgErro, setImgErro] = useState(false);

  const formatted = new Date(data).toLocaleDateString("pt-BR", {
    timeZone: "UTC",
  });

  return (
    <Link
      href={`/artigos/${slug}`}
      className="group block overflow-hidden rounded-2xl border border-zinc-800/70
                 bg-zinc-900/40 backdrop-blur-sm shadow-lg shadow-black/20
                 hover:shadow-black/40 transition-all duration-300
                 focus:outline-none focus:ring-2 focus:ring-zinc-600/60"
    >
      {imagem && !imgErro ? (
        <div className="relative aspect-video w-full">
          <Image
            src={imagem}
            alt={titulo}
            fill
            sizes="(max-width:768px) 100vw, 600px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            onError={() => setImgErro(true)}
          />
          {/* overlay para texto */}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/60 via-black/25 to-transparent" />
        </div>
      ) : (
        // fallback sem imagem
        <div className="aspect-video w-full bg-linear-to-br from-zinc-800 to-zinc-900" />
      )}

      <div className="p-5">
        <h3 className="text-lg font-semibold text-white tracking-tight">{titulo}</h3>
        <p className="mt-1 text-xs text-zinc-400">
          {autor} • {formatted}
        </p>

        {descricao && (
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-zinc-300/90">
            {descricao}
          </p>
        )}

        <span className="mt-4 inline-block text-sm font-medium text-zinc-300 group-hover:text-white">
          Ler artigo →
        </span>
      </div>
    </Link>
  );
}


