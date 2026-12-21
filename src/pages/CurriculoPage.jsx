import { curriculo } from '../data/curriculo'

function Secao({ titulo, children }) {
  return (
    <section className="border-t border-border/60 py-6 print:break-inside-auto print:py-3">
      <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground print:mb-2 print:text-foreground">
        {titulo}
      </h2>
      {children}
    </section>
  )
}

export function CurriculoPage() {
  const c = curriculo
  const semProtocolo = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
  return (
    <main className="bg-background print:bg-white print:text-black">
      <article className="cv mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-0 print:max-w-none print:px-0 print:py-0">
        <header className="pb-6 print:pb-3">
          <h1 className="text-2xl font-medium uppercase tracking-[0.1em] text-foreground sm:tracking-[0.15em] print:text-xl print:tracking-normal">
            {c.nome}
          </h1>
          <p className="mt-2 text-sm text-foreground">{c.cargo}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground print:text-black">
            {c.local} | <a href={`mailto:${c.email}`} className="underline underline-offset-4">{c.email}</a>
            <br />
            LinkedIn: <a href={c.linkedin} className="underline underline-offset-4">linkedin.com/in/gabrielcampeão</a> | GitHub:{' '}
            <a href={c.github} className="underline underline-offset-4">{semProtocolo(c.github)}</a> | Portfólio:{' '}
            <a href={c.site} className="underline underline-offset-4">{semProtocolo(c.site)}</a>
          </p>
          <p className="mt-5 print:hidden">
            <a
              href={c.pdf}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-border/70 px-4 py-3 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-foreground transition-colors hover:bg-muted/50"
            >
              Baixar currículo em PDF
            </a>
          </p>
        </header>

        <Secao titulo="Resumo profissional">
          <p className="text-sm leading-relaxed text-foreground">{c.resumo}</p>
        </Secao>

        <Secao titulo="Habilidades técnicas">
          <ul className="space-y-1.5 text-sm leading-relaxed text-foreground">
            {c.habilidades.map((h) => (
              <li key={h.grupo}>
                <strong className="font-medium">{h.grupo}:</strong> {h.itens}
              </li>
            ))}
          </ul>
        </Secao>

        <Secao titulo="Experiência profissional">
          <div className="space-y-6 print:space-y-3">
            {c.experiencias.map((e) => (
              <div key={`${e.empresa}-${e.inicio}`} className="print:break-inside-avoid">
                <h3 className="text-sm font-medium text-foreground">{e.cargo}</h3>
                <p className="text-sm text-muted-foreground print:text-black">
                  {e.empresa} | {e.local} | {e.periodo}
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-foreground">
                  {e.itens.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Secao>

        <Secao titulo="Projetos">
          <div className="space-y-5 print:space-y-3">
            {c.projetos.map((p) => (
              <div key={p.nome} className="print:break-inside-avoid">
                <h3 className="text-sm font-medium text-foreground">
                  {p.nome} | {p.stack}
                </h3>
                <p className="text-sm text-muted-foreground print:text-black">
                  <a href={`https://${p.link}`} className="underline underline-offset-4">{p.link}</a>
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-foreground">
                  {p.itens.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Secao>

        <Secao titulo="Formação acadêmica">
          {c.formacao.map((f) => (
            <div key={f.curso}>
              <h3 className="text-sm font-medium text-foreground">{f.curso}</h3>
              <p className="text-sm text-muted-foreground print:text-black">
                {f.instituicao} | {f.periodo}
              </p>
            </div>
          ))}
        </Secao>

        <Secao titulo="Certificações">
          <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-foreground">
            {c.certificacoes.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </Secao>

        <Secao titulo="Idiomas">
          <p className="text-sm text-foreground">{c.idiomas}</p>
        </Secao>
      </article>
    </main>
  )
}
