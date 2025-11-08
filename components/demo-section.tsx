import { Play } from "lucide-react"

export function DemoSection() {
  return (
    <section id="demo" className="py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-5xl">
          {/* Section header */}
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Veja o MVP em ação</h2>
            <p className="text-balance text-lg text-muted-foreground">
              Descubra como nossa IA transforma suas reuniões em insights acionáveis
            </p>
          </div>

          {/* Video placeholder */}
          <div className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
            <div className="aspect-video w-full bg-gradient-to-br from-primary/20 via-accent/10 to-background">
              {/* Placeholder content */}
              <div className="flex h-full items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/20 backdrop-blur-sm transition-all group-hover:scale-110 group-hover:bg-primary/30">
                    <Play className="h-10 w-10 fill-primary text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground">Insira seu vídeo do YouTube ou GIF aqui</p>
                  <p className="mt-2 text-xs text-muted-foreground/60">Substitua este placeholder com seu conteúdo</p>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          </div>

          {/* Features grid */}
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <span className="text-2xl">🎙️</span>
              </div>
              <h3 className="mb-2 font-semibold">Gravação Automática</h3>
              <p className="text-sm text-muted-foreground">Capture áudio e vídeo com qualidade profissional</p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <span className="text-2xl">✍️</span>
              </div>
              <h3 className="mb-2 font-semibold">Transcrição Inteligente</h3>
              <p className="text-sm text-muted-foreground">Identifique falantes e transcreva com precisão</p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <span className="text-2xl">🤖</span>
              </div>
              <h3 className="mb-2 font-semibold">Resumo com IA</h3>
              <p className="text-sm text-muted-foreground">Extraia insights e ações importantes automaticamente</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
