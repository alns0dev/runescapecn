import { Suspense, lazy, useMemo } from "react"
import { Link, useLocation } from "react-router-dom"

import { componentRegistry, firstComponentSlug } from "@/docs/registry"
import { useHead } from "@/hooks/use-head"

import { Button } from "@/components/ui/button"
import { TooltipProvider } from "@/components/ui/tooltip"
import { SiteNavLinks } from "@/components/site-nav-links"
import { SiteFooter } from "@/components/site-footer"

function App() {
  const { pathname } = useLocation()

  const isWhyPage = pathname === "/why"

  useHead(
    isWhyPage ? "Why RuneScapeCN" : undefined,
    isWhyPage
      ? "Why RuneScapeCN exists — a tribute to the iconic design language of Old School RuneScape, bringing OSRS visual DNA into reusable UI components."
      : undefined
  )

  const latestComponents = useMemo(
    () =>
      [...componentRegistry]
        .filter((c) => !c.hidden)
        .map((c, i) => ({ ...c, _index: i }))
        .sort((a, b) => {
          const diff =
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          return diff !== 0 ? diff : b._index - a._index
        })
        .slice(0, 3)
        .map((component) => ({
          ...component,
          Demo: lazy(component.demo!),
        })),
    []
  )

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-rs-brown-dark flex flex-col">
        <header className="sticky top-0 z-50 border-b-2 border-black bg-rs-brown-dark">
          <div className="max-w-[1400px] mx-auto flex items-center justify-between h-14 px-4 md:px-8">
            <Link to="/" className="flex items-center gap-2">
              <img src="/logo.svg" alt="runescapecn" className="h-7" />
            </Link>
            <SiteNavLinks />
          </div>
        </header>

        <main className="flex-1">
          {isWhyPage ? (
            <section className="px-4 py-14 md:py-20">
              <div className="max-w-[980px] mx-auto rs-stone-bg border-2 border-black shadow-[inset_-1px_-1px_0_rgba(0,0,0,0.5),inset_1px_1px_0_rgba(255,255,255,0.08),6px_6px_0_rgba(0,0,0,0.4)] p-6 md:p-10 space-y-6">
                <h1 className="text-5xl md:text-7xl text-rs-gold normal-case font-[family-name:var(--font-rs-bold)]">
                  Why RuneScapeCN
                </h1>
                <p className="text-xl md:text-2xl text-rs-orange font-[family-name:var(--font-rs)] leading-relaxed">
                  OrcDev showed what is possible with{" "}
                  <a
                    href="https://www.warcraftcn.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-rs-gold underline underline-offset-4 hover:text-rs-yellow transition-none"
                  >
                    warcraftcn.com
                  </a>
                  : a focused UI language that feels native to the game
                  instead of generic web design.
                </p>
                <p className="text-lg md:text-xl text-rs-brown-light leading-relaxed">
                  In the decades-long rivalry of RuneScape vs Warcraft,
                  both communities built{" "}
                  <span className="text-rs-cyan">legends</span>. But web
                  tooling around RuneScape deserved the same level of craft
                  and identity. As a 20+ year RuneScape player, this project
                  exists because RuneScape could not be left behind.
                </p>
                <p className="text-lg md:text-xl text-rs-brown-light leading-relaxed">
                  runescapecn brings OSRS visual DNA into reusable components:
                  hard edges, beveled borders, local RuneStar fonts, and{" "}
                  <span className="text-rs-yellow">
                    practical shadcn-style APIs
                  </span>{" "}
                  so teams can build fast without losing the world feel.
                </p>
                <div className="border-t-2 border-black pt-4">
                  <Link
                    to="/"
                    className="inline-flex items-center border-2 border-black bg-rs-gold px-4 py-2 text-black font-[family-name:var(--font-rs-bold)] shadow-[inset_1px_1px_0_rgba(255,255,255,0.3),inset_-1px_-1px_0_rgba(0,0,0,0.5)] hover:text-rs-yellow transition-none"
                  >
                    Back To Components
                  </Link>
                </div>
              </div>
            </section>
          ) : (
            <>
              <section className="relative flex items-center justify-center px-4 py-20 md:py-32 overflow-hidden">

                <div className="relative z-10 max-w-[750px] w-full rs-stone-bg border-2 border-black shadow-[inset_-1px_-1px_0_rgba(0,0,0,0.5),inset_1px_1px_0_rgba(255,255,255,0.08),6px_6px_0_rgba(0,0,0,0.4)] flex flex-col items-center text-center px-6 py-16 md:px-12 md:py-24">
                  <img src="/logo.svg" alt="runescapecn" className="h-12 md:h-16 mb-6" />

                  <p className="text-xl md:text-2xl text-rs-brown-light max-w-xl mb-8 font-[family-name:var(--font-rs-quill)] leading-relaxed normal-case">
                    Old School RuneScape-themed UI components built on
                    shadcn/ui. Classic OSRS borders, authentic fonts, and
                    that Gielinor feel.
                  </p>

                  <p className="text-base md:text-lg text-rs-orange max-w-xl mb-8 font-[family-name:var(--font-rs)] leading-relaxed normal-case">
                    Work in progress: more OSRS-inspired UI components are
                    actively being added.
                  </p>

                  <Button asChild size="lg" className="text-lg px-10">
                    <a href="#latest-components">See Components</a>
                  </Button>
                </div>
              </section>

              <section
                id="latest-components"
                className="max-w-[1400px] mx-auto px-4 md:px-8 pb-20"
              >
                <div className="flex items-center justify-between mb-6 border-b-2 border-rs-brown-light/40 pb-3">
                  <h2 className="text-xl text-rs-gold font-[family-name:var(--font-rs-bold)]">
                    Latest Components
                  </h2>
                  <Link
                    to={`/docs/components/${firstComponentSlug}`}
                    className="text-base text-rs-orange hover:text-rs-yellow transition-none"
                  >
                    Browse All
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {latestComponents.map((component) => (
                    <article
                      key={component.slug}
                      className="rs-stone-bg border-2 border-black shadow-[inset_1px_1px_0_rgba(255,255,255,0.08),inset_-1px_-1px_0_rgba(0,0,0,0.5)] p-4 flex flex-col gap-4"
                    >
                      {/* Fixed-height preview so every card lines up; tall demos are clipped (full demo is one click away) */}
                      <div className="flex h-80 items-center justify-center overflow-hidden border-2 border-black bg-rs-brown-dark p-4">
                        <Suspense
                          fallback={
                            <p className="text-base text-rs-brown-light">
                              Loading preview...
                            </p>
                          }
                        >
                          <component.Demo />
                        </Suspense>
                      </div>

                      <div className="space-y-2">
                        <p className="text-rs-brown-light text-sm uppercase">
                          Added {component.createdAt}
                        </p>
                        <h3 className="text-rs-gold text-2xl font-[family-name:var(--font-rs-bold)] uppercase">
                          {component.name}
                        </h3>
                        <p className="text-rs-brown-light text-base leading-relaxed">
                          {component.description}
                        </p>
                      </div>

                      <Button asChild className="w-full mt-auto">
                        <Link to={`/docs/components/${component.slug}`}>
                          View {component.name}
                        </Link>
                      </Button>
                    </article>
                  ))}
                </div>
              </section>

              <section className="max-w-[1400px] mx-auto px-4 md:px-8 pb-24">
                <div className="rs-stone-bg border-2 border-black shadow-[inset_-1px_-1px_0_rgba(0,0,0,0.5),inset_1px_1px_0_rgba(255,255,255,0.08),6px_6px_0_rgba(0,0,0,0.4)] p-6 md:p-10 flex flex-col md:flex-row md:items-center gap-8">
                  {/* Mini faux-browser preview */}
                  <div className="w-full md:w-[320px] shrink-0 border-2 border-black bg-rs-brown-dark shadow-[inset_1px_1px_0_rgba(255,255,255,0.08),inset_-1px_-1px_0_rgba(0,0,0,0.5)]">
                    <div className="flex items-center gap-2 border-b-2 border-black bg-rs-brown-medium px-2 py-1.5">
                      <span className="h-2.5 w-2.5 border border-black bg-rs-red" />
                      <span className="h-2.5 w-2.5 border border-black bg-rs-yellow" />
                      <span className="h-2.5 w-2.5 border border-black bg-rs-green" />
                      <span className="ml-1 text-xs text-rs-brown-light truncate font-[family-name:var(--font-rs)]">
                        gielinor-times.com
                      </span>
                    </div>
                    <div className="p-3 space-y-2">
                      <div className="text-center text-rs-gold text-lg font-[family-name:var(--font-rs-quill-caps)] normal-case">
                        Gielinor Times
                      </div>
                      <div className="h-1.5 w-full bg-rs-brown-light/30" />
                      <div className="grid grid-cols-3 gap-1.5">
                        <div className="h-10 border border-black bg-rs-brown-medium" />
                        <div className="h-10 border border-black bg-rs-brown-medium" />
                        <div className="h-10 border border-black bg-rs-brown-medium" />
                      </div>
                      <div className="h-1.5 w-2/3 bg-rs-brown-light/20" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h2 className="text-2xl md:text-3xl text-rs-gold uppercase font-[family-name:var(--font-rs-bold)]">
                      See It In Action
                    </h2>
                    <p className="max-w-xl text-base md:text-lg text-rs-brown-light leading-relaxed">
                      A complete OSRS fan-site built entirely from runescapecn
                      components — navigation, cards, tables, tabs, forms, and
                      more, composed into one real page.
                    </p>
                    <Button asChild size="lg">
                      <Link to="/showcase">View The Showcase</Link>
                    </Button>
                  </div>
                </div>
              </section>
            </>
          )}
        </main>

        <SiteFooter />
      </div>
    </TooltipProvider>
  )
}

export { App }
