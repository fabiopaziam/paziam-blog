// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// -----------------------------
// Metadados padrão do site
// -----------------------------
export const metadata: Metadata = {
  title: {
    default: "Paziam Dark | Mistérios e Lendas Urbanas",
    template: "%s | Paziam Dark",
  },
  description:
    "Blog criado por Fabio Paziam. Relatos, mistérios e histórias sombrias contadas com detalhes. Feito em Next.js e Tailwind.",
  keywords: [
    "Paziam Dark",
    "blog",
    "mistérios",
    "lendas urbanas",
    "histórias reais",
    "Next.js",
  ],
  authors: [{ name: "Fabio Paziam" }],
  creator: "Fabio Paziam",
  metadataBase: new URL("https://paziam-dark.vercel.app"), // troque depois do deploy
  openGraph: {
    title: "Paziam Dark | Mistérios e Lendas Urbanas",
    description:
      "Relatos, mistérios e histórias sombrias contadas com detalhes.",
    url: "https://paziam-dark.vercel.app",
    siteName: "Paziam Dark",
    images: [
      {
        url: "/icon.png",
        width: 800,
        height: 600,
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paziam Dark | Mistérios e Lendas Urbanas",
    description:
      "Blog criado por Fabio Paziam. Relatos, mistérios e histórias sombrias.",
    images: ["/icon.png"],
    creator: "@fabio_paziam",
  },
};

// -----------------------------
// Layout principal (estrutura global)
// -----------------------------
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="antialiased min-h-screen bg-zinc-950 text-zinc-50 flex flex-col">
        {/* Cabeçalho */}
        <Header />

        {/* Conteúdo principal */}
        <main className="flex-1">{children}</main>

        {/* Rodapé */}
        <Footer />
      </body>
    </html>
  );
}


