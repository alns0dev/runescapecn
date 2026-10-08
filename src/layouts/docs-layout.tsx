import { useEffect, useState } from "react"
import { Link, Outlet, useLocation } from "react-router-dom"
import { Menu, X } from "lucide-react"

import { DocsSidebar } from "@/components/docs-sidebar"
import { SiteNavLinks } from "@/components/site-nav-links"
import { SiteFooter } from "@/components/site-footer"
import { TooltipProvider } from "@/components/ui/tooltip"

function DocsLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setSidebarOpen(false)
  }, [pathname])

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-rs-brown-dark flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b-2 border-black bg-rs-brown-dark">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between h-14 px-4 md:px-8">
          <div className="flex items-center gap-3">
            {/* Mobile hamburger */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden text-rs-brown-light hover:text-rs-yellow transition-none cursor-pointer"
            >
              {sidebarOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>

            <Link to="/" className="flex items-center gap-2">
              <img src="/logo.svg" alt="runescapecn" className="h-7" />
            </Link>
          </div>

          <SiteNavLinks />
        </div>
      </header>

      <div className="flex flex-1 max-w-[1400px] mx-auto w-full">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-64 shrink-0 border-r-2 border-black bg-rs-brown-dark overflow-y-auto sticky top-14 h-[calc(100vh-3.5rem)]">
          <DocsSidebar />
        </aside>

        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <>
            <div
              className="fixed inset-0 z-40 bg-black/60 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
            <aside className="fixed left-0 top-14 z-50 w-64 h-[calc(100vh-3.5rem)] border-r-2 border-black bg-rs-brown-dark overflow-y-auto lg:hidden">
              <DocsSidebar onNavigate={() => setSidebarOpen(false)} />
            </aside>
          </>
        )}

        {/* Main content */}
        <main className="flex-1 min-w-0 px-4 md:px-8 py-8">
          <Outlet key={pathname} />
        </main>
      </div>

      {/* Footer */}
      <SiteFooter />
      </div>
    </TooltipProvider>
  )
}

export { DocsLayout }
