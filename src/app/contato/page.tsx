// src/app/contato/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type State = "idle" | "sending" | "success" | "error";

export default function ContatoPage() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [assunto, setAssunto] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [status, setStatus] = useState<State>("idle");
  const [erro, setErro] = useState("");
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErro("");

    try {
      const res = await fetch("/api/contatos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, email, assunto, mensagem }),
      });
      const json = await res.json();

      if (!res.ok || !json.ok) throw new Error(json?.error || "Falha ao enviar");

      // redireciona para a página de sucesso
      router.push("/contato/sucesso");
    } catch (err: any) {
      setStatus("error");
      setErro(err?.message || "Erro inesperado");
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Envie seu relato</h1>
      <p className="mt-2 text-zinc-400">
        Lendas urbanas, experiências estranhas, relatos de madrugada… conte sua história.
      </p>

      <form onSubmit={onSubmit} className="mt-8 space-y-5">
        <div>
          <label className="block text-sm text-zinc-300 mb-1">Nome *</label>
          <input
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-zinc-100 outline-none focus:ring-2 focus:ring-zinc-600"
            placeholder="Seu nome ou apelido"
            required
          />
        </div>

        <div>
          <label className="block text-sm text-zinc-300 mb-1">E-mail *</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-zinc-100 outline-none focus:ring-2 focus:ring-zinc-600"
            placeholder="voce@email.com"
            required
          />
        </div>

        <div>
          <label className="block text-sm text-zinc-300 mb-1">Assunto (opcional)</label>
          <input
            value={assunto}
            onChange={(e) => setAssunto(e.target.value)}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-zinc-100 outline-none focus:ring-2 focus:ring-zinc-600"
            placeholder="Ex: Passos no corredor às 3h"
          />
        </div>

        <div>
          <label className="block text-sm text-zinc-300 mb-1">Mensagem *</label>
          <textarea
            value={mensagem}
            onChange={(e) => setMensagem(e.target.value)}
            rows={6}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-zinc-100 outline-none focus:ring-2 focus:ring-zinc-600 leading-relaxed"
            placeholder="Descreva com detalhes…"
            required
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={status === "sending"}
            className="rounded-lg bg-zinc-100 text-zinc-900 px-4 py-2 text-sm font-medium hover:opacity-90 disabled:opacity-60"
          >
            {status === "sending" ? "Enviando..." : "Enviar relato"}
          </button>

          {status === "error" && (
            <span className="text-red-400 text-sm">Erro: {erro}</span>
          )}
        </div>
      </form>
    </main>
  );
}
