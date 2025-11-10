// src/lib/api.ts
export type Article = {
  _id?: string;
  slug: string;
  titulo: string;
  autor: string;
  data: string;      // ISO
  conteudo: string;
  imagem?: string;
  descricao?: string;
};

const BASE = "https://crudcrud.com/api/186eff0d13a64535be6081ad952941af";
const RESOURCE = `${BASE}/artigos`;

async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, { ...init, cache: "no-store" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as T;
}

export async function getArtigos(): Promise<Article[]> {
  try {
    const data = await fetchJson<any[]>(RESOURCE);
    const normalizados = (data ?? []).map((i) => ({
      _id: i._id,
      slug: i.slug,
      titulo: i.titulo,
      autor: i.autor,
      data: i.data,
      conteudo: i.conteudo,
      imagem: i.imagem,
      descricao: i.descricao,
    })) as Article[];

    // se API estiver vazia, cai pro JSON local
    if (normalizados.length > 0) return normalizados;
  } catch {
    // ignora e tenta local
  }

  const local = await import("@/data/artigos.json");
  return local.default as Article[];
}

export async function getArtigoBySlug(slug: string): Promise<Article | null> {
  const todos = await getArtigos();
  return todos.find((a) => a.slug === slug) ?? null;
}
