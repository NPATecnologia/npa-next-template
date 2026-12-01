const checklist = [
  { item: "Next.js 16 com App Router", detalhe: "Server Components por padrão" },
  { item: "TypeScript estrito", detalhe: "npm run typecheck no CI" },
  { item: "Tailwind CSS v4", detalhe: "tokens da marca em globals.css" },
  { item: "ESLint + Prettier", detalhe: "mesmo padrão em todo projeto" },
  { item: "CI no GitHub Actions", detalhe: "tipos, lint e build a cada push" },
  { item: "Dependabot e templates", detalhe: "issues, PR e política de segurança" },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-12 px-6 py-20">
      <header className="flex flex-col gap-4">
        <span className="font-mono text-sm tracking-widest text-primary">NPA TECNOLOGIA · TEMPLATE</span>
        <h1 className="text-4xl font-semibold leading-tight sm:text-6xl">
          Projeto novo,
          <br />
          <span className="text-primary">mesmo padrão.</span>
        </h1>
        <p className="max-w-2xl text-lg text-muted">
          Ponto de partida dos sites e sistemas da NPA. Troque esta página e comece pelo que importa para o cliente.
        </p>
      </header>

      <ul className="grid gap-px overflow-hidden rounded-lg bg-surface-1 sm:grid-cols-2 lg:grid-cols-3">
        {checklist.map(({ item, detalhe }) => (
          <li key={item} className="flex flex-col gap-1 bg-surface-0 p-6">
            <span className="font-medium">{item}</span>
            <span className="font-mono text-sm text-muted">{detalhe}</span>
          </li>
        ))}
      </ul>

      <footer className="font-mono text-sm text-muted">
        Desenvolvido por{" "}
        <a className="text-primary underline-offset-4 hover:underline" href="https://www.npatecnologia.com.br/">
          NPA Tecnologia
        </a>
      </footer>
    </main>
  );
}
