import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-lg">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="font-mono text-lg font-bold text-primary-foreground">M</span>
          </div>
          <span className="text-xl font-bold">MVP</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link href="#demo" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Demonstração
          </Link>
          <Link href="#seguranca" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Segurança
          </Link>
          <Link href="#planos" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Planos
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
            Entrar
          </Button>
          <Button size="sm">Começar Grátis</Button>
        </div>
      </div>
    </header>
  )
}
