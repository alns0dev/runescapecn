import { useEffect, useState } from "react"

import { useHead } from "@/hooks/use-head"
import { applyTheme, readTheme, themes, type ThemeName } from "@/lib/themes"
import { CodeBlock } from "@/components/code-block"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Orb } from "@/components/ui/orb"
import { Progress } from "@/components/ui/progress"

function ThemesPage() {
  const [active, setActive] = useState<ThemeName>(readTheme)

  useHead(
    "Themes",
    "Prebuilt OSRS themes for runescapecn: Classic stone-brown, Modern slate, and Parchment. Install any of them with the shadcn CLI."
  )

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="max-w-3xl space-y-10">
      <div>
        <h1 className="text-3xl md:text-4xl text-rs-gold font-[family-name:var(--font-rs-bold)] mb-3">
          Themes
        </h1>
        <p className="text-lg text-rs-brown-light leading-relaxed">
          Every component reads its colors from <span className="text-rs-cyan">--rs-*</span>{" "}
          CSS variables, so a theme is just a set of variables. Pick one in
          the header to preview it across the whole site, or install it into
          your project with the shadcn CLI.
        </p>
      </div>

      {themes.map((theme) => (
        <section key={theme.value} className="space-y-4">
          <div className="flex items-center justify-between border-b-2 border-rs-brown-light/40 pb-3">
            <div>
              <h2 className="text-xl text-rs-gold uppercase font-[family-name:var(--font-rs-bold)]">
                {theme.label}
              </h2>
              <p className="text-base text-rs-brown-light">{theme.description}</p>
            </div>
            <Button
              size="sm"
              variant={active === theme.value ? "stone" : "default"}
              disabled={active === theme.value}
              onClick={() => {
                applyTheme(theme.value)
                setActive(theme.value)
              }}
            >
              {active === theme.value ? "Active" : "Use"}
            </Button>
          </div>

          {/* Scoped preview: [data-theme] on any element re-points the variables below it */}
          <div
            data-theme={theme.value}
            className="rs-stone-bg rs-border p-5 space-y-4 text-foreground"
          >
            <div className="flex flex-wrap items-center gap-3">
              <Button>Attack</Button>
              <Button variant="stone">Bank</Button>
              <Button variant="destructive">Drop</Button>
              <Badge>Members</Badge>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <Orb type="hitpoints" value={74} icon="♥" />
              <Orb type="prayer" value={43} icon="✦" />
              <p className="text-rs-orange">
                Welcome to <span className="text-rs-gold">Lumbridge</span>.
              </p>
            </div>
            <Progress dynamicColor value={62} max={99} label="62/99 Woodcutting" />
            <Input placeholder="Enter amount..." />
          </div>

          <CodeBlock
            code={`pnpm dlx shadcn@latest add https://runescapecn.com/r/themes/${theme.value}.json`}
          />
        </section>
      ))}
    </div>
  )
}

export { ThemesPage }
