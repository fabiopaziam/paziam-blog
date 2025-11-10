export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-900/60 py-6 mt-10">
      <div className="mx-auto max-w-6xl px-6 text-center text-sm text-zinc-500">
        <p>© {new Date().getFullYear()} Todos os direitos reservados.</p>
        <p className="mt-1">
          Criado com 💻 e ☕ por{" "}
          <span className="text-zinc-300 font-medium">Fabio Paziam</span>
        </p>
      </div>
    </footer>
  );
}
