import { Button } from "@/components/ui/button"
import { Check, Lock } from "lucide-react"

export function PricingSection() {
  return (
    <section id="planos" className="py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          {/* Section header */}
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Escolha o plano ideal para você</h2>
            <p className="text-balance text-lg text-muted-foreground">
              Comece grátis e evolua conforme suas necessidades
            </p>
          </div>

          {/* Pricing cards grid */}
          <div className="grid gap-6 lg:grid-cols-4">
            {/* Free Plan - Active */}
            <div className="relative rounded-2xl border-2 border-primary bg-card p-6 shadow-lg">
              <div className="mb-4">
                <h3 className="text-2xl font-bold">Free</h3>
                <p className="mt-2 text-sm text-muted-foreground">Para quem quer experimentar</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">Grátis</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">14 dias grátis</p>
              </div>

              <Button className="mb-6 w-full" size="lg">
                Começar Agora
              </Button>

              <div className="space-y-3">
                <p className="text-sm font-semibold">Inclui:</p>
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm">Até 120 minutos mensais de gravação</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm">Identificação de falantes automática</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm">Resumo rápido com IA (até 10 linhas)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm">Reprodução de áudio/vídeo no app</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm">3 uploads de até 30 minutos cada</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm">Apps iOS e Android</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm">Armazenamento por 7 dias</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm">Criptografia TLS/AES + LGPD</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Pro Plan - Locked */}
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm">
              {/* Glassmorphism overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-background/60 to-background/80 backdrop-blur-md" />

              {/* Lock icon */}
              <div className="absolute right-4 top-4 z-10">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted/50 backdrop-blur-sm">
                  <Lock className="h-5 w-5 text-muted-foreground" />
                </div>
              </div>

              <div className="relative z-10 opacity-60">
                <div className="mb-4">
                  <h3 className="text-2xl font-bold">Pro</h3>
                  <p className="mt-2 text-sm text-muted-foreground">Para profissionais e pequenas equipes</p>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">R$ —</span>
                    <span className="text-muted-foreground">/mês</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">ou R$ —/mês anual</p>
                </div>

                <Button className="mb-6 w-full" size="lg" disabled>
                  Em Desenvolvimento
                </Button>

                <div className="space-y-3">
                  <p className="text-sm font-semibold">Tudo do Free, mais:</p>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                      <span className="text-sm">Até 1.200 minutos mensais</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                      <span className="text-sm">Reuniões de até 90 minutos</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                      <span className="text-sm">Resumo detalhado com GPT</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                      <span className="text-sm">Templates personalizados</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                      <span className="text-sm">Integração Zapier e Notion</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Plan - Locked */}
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-background/60 to-background/80 backdrop-blur-md" />

              <div className="absolute right-4 top-4 z-10">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted/50 backdrop-blur-sm">
                  <Lock className="h-5 w-5 text-muted-foreground" />
                </div>
              </div>

              <div className="relative z-10 opacity-60">
                <div className="mb-4">
                  <div className="mb-2 inline-block rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold">
                    Melhor custo-benefício
                  </div>
                  <h3 className="text-2xl font-bold">Business</h3>
                  <p className="mt-2 text-sm text-muted-foreground">Para times em crescimento</p>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">R$ —</span>
                    <span className="text-muted-foreground">/usuário</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">ou R$ —/mês anual</p>
                </div>

                <Button className="mb-6 w-full" size="lg" disabled>
                  Em Desenvolvimento
                </Button>

                <div className="space-y-3">
                  <p className="text-sm font-semibold">Tudo do Pro, mais:</p>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                      <span className="text-sm">Reuniões ilimitadas até 4h</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                      <span className="text-sm">IA personalizada por equipe</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                      <span className="text-sm">Painel administrativo</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                      <span className="text-sm">Análises de produtividade</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                      <span className="text-sm">Retenção ilimitada</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enterprise Plan - Locked */}
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-background/60 to-background/80 backdrop-blur-md" />

              <div className="absolute right-4 top-4 z-10">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted/50 backdrop-blur-sm">
                  <Lock className="h-5 w-5 text-muted-foreground" />
                </div>
              </div>

              <div className="relative z-10 opacity-60">
                <div className="mb-4">
                  <h3 className="text-2xl font-bold">Enterprise</h3>
                  <p className="mt-2 text-sm text-muted-foreground">Para organizações de grande porte</p>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold">Sob consulta</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">Demo personalizada</p>
                </div>

                <Button className="mb-6 w-full" size="lg" disabled>
                  Em Desenvolvimento
                </Button>

                <div className="space-y-3">
                  <p className="text-sm font-semibold">Tudo do Business, mais:</p>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                      <span className="text-sm">IA customizada (GPT-4o)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                      <span className="text-sm">Integrações dedicadas</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                      <span className="text-sm">SSO e controle corporativo</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                      <span className="text-sm">Customer Success Manager</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                      <span className="text-sm">SLA 99.9%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 text-center">
            <p className="text-muted-foreground">
              Precisa de mais informações?{" "}
              <Button variant="link" className="p-0 text-primary">
                Entre em contato com nossa equipe
              </Button>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
