export const dynamic = "force-static";

export default function SobrePage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight text-white">Sobre</h1>
      <p className="mt-2 text-zinc-400">
        O <strong>Paziam Dark</strong> é um blog criado por Fabio Paziam, dedicado a
        mistérios, lendas urbanas e relatos que desafiam a razão.
      </p>

      <div className="mt-8 space-y-4 text-zinc-200 leading-relaxed">
        <p>
          Aqui você encontra histórias coletadas e recontadas com cuidado, sempre
          buscando o clima certo: suspense, curiosidade e aquela sensação de que há
          algo além do que podemos explicar.
        </p>
        <p>
          A proposta é simples: textos diretos, leitura fluida e imagens que ajudam
          a compor a atmosfera. Sem exageros — apenas boas histórias contadas do
          jeito certo.
        </p>
        <p>
          Se você tem um relato, lenda da sua cidade ou experiência pessoal e quer
          ver por aqui, envie sua sugestão. Adoro ouvir novas versões do desconhecido.
        </p>
      </div>

      <div className="mt-10 text-sm text-zinc-400">
        <p>
          Criado por <span className="text-zinc-200 font-medium">Fabio Paziam</span>.
        </p>
      </div>
    </section>
  );
}
