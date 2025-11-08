import { Shield, Lock, FileCheck, Server } from "lucide-react"

export function SecuritySection() {
  return (
    <section id="seguranca" className="py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-5xl">
          {/* Section header */}
          <div className="mb-12 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm">
              <Shield className="h-4 w-4 text-primary" />
              <span>Segurança e Conformidade</span>
            </div>
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Seus dados estão seguros conosco</h2>
            <p className="text-balance text-lg text-muted-foreground">
              Conformidade total com LGPD e as melhores práticas de segurança da indústria
            </p>
          </div>

          {/* Security features grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-border bg-card p-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <FileCheck className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-2 font-semibold">Conformidade LGPD</h3>
              <p className="text-sm text-muted-foreground">100% em conformidade com a Lei Geral de Proteção de Dados</p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Lock className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-2 font-semibold">Criptografia AES-256</h3>
              <p className="text-sm text-muted-foreground">Dados criptografados em repouso e em trânsito (TLS 1.3)</p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Server className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-2 font-semibold">Infraestrutura AWS</h3>
              <p className="text-sm text-muted-foreground">Hospedado em servidores seguros da Amazon Web Services</p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Shield className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-2 font-semibold">Exclusão Garantida</h3>
              <p className="text-sm text-muted-foreground">Dados removidos definitivamente em até 7 dias úteis</p>
            </div>
          </div>

          {/* Additional info */}
          <div className="mt-12 rounded-2xl border border-primary/20 bg-primary/5 p-8">
            <div className="flex flex-col items-center gap-6 md:flex-row">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary/20">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="mb-2 text-xl font-semibold">Compromisso com sua privacidade</h3>
                <p className="text-muted-foreground">
                  Seus dados nunca são compartilhados com terceiros. Você tem controle total sobre suas informações e
                  pode solicitar a exclusão a qualquer momento. Nossa política de privacidade é transparente e está
                  sempre disponível para consulta.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
