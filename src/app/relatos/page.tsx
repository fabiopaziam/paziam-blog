// src/app/relatos/page.tsx
// Lista pública dos relatos enviados via /contato (dados do CrudCrud)

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Relatos enviados",
  description:
    "Relatos enviados pelos leitores do Paziam Dark. Histórias reais, mistérios, lendas urbanas e experiências estranhas.",
};

type Relato = {
  _id: string;
  nome: string;
  email: string;
  assunto?: string;
  mensagem: string;
  criadoEm?: string; // ISO
};

// SUA chave do CrudCrud — pode trocar quando quiser
const BASE = "https://crudcrud.com/api/186eff0d13a64535be6081ad952941af";
const RESOURCE = `${BASE}/contatos`;

async function getRelatos(): Promise<Relato[]> {
  try {
    const res = await fetch(RESOURCE, { cache: "no-store" });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

function firstName(nome = "") {
  return nome.trim().split(/\s+/)[0] || "Anônimo";
}

function maskEmail(email = "") {
  if (!email.includes("@")) return "email oculto";
  const [user, domain] = email.split("@");
  const visible = user.slice(0, 2);
  const masked = "*".repeat(Math.max(0, user.length - 2));
  return `${visible}${masked}@${domain}`;
}

function formatDate(iso?: string) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("pt-BR", { timeZone: "UTC" });
  } catch {
    return "";
  }
}

function excerpt(text = "", n = 200) {
  const t = text.trim();
  return t.length > n ? `${t.slice(0, n)}…` : t;
}

export default async function RelatosPage() {
  const relatos = await getRelatos();
  const lista = relatos.slice().reverse(); // mais recentes primeiro

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Relatos enviados</h1>
      <p className="mt-2 text-zinc-400">
        Relatos que leitores compartilharam com o Paziam Dark. E-mails são
        mascarados para privacidade. Envie o seu em{" "}
        <a href="/contato" className="underline hover:opacity-80">
          /contato
        </a>
        .
      </p>

      {lista.length === 0 ? (
        <p className="mt-10 text-zinc-400">Nenhum relato por enquanto.</p>
      ) : (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((r) => (
            <li
              key={r._id}
              className="group rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 hover:border-zinc-700 transition-colors"
            >
              <div className="text-sm text-zinc-400">
                <span className="font-medium text-zinc-200">
                  {firstName(r.nome)}
                </span>
                {" • "}
                <span>{maskEmail(r.email)}</span>
                {r.criadoEm ? (
                  <>
                    {" • "}
                    <time dateTime={r.criadoEm}>{formatDate(r.criadoEm)}</time>
                  </>
                ) : null}
              </div>

              {r.assunto ? (
                <h3 className="mt-2 text-lg font-semibold">{r.assunto}</h3>
              ) : null}

              <p className="mt-2 text-zinc-300 leading-relaxed">
                {excerpt(r.mensagem, 220)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
