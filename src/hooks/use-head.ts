import { useEffect } from "react"
import { useLocation } from "react-router-dom"

const SITE_URL = "https://runescapecn.com"
const DEFAULT_TITLE = "runescapecn | Old School RuneScape UI Components"
const DEFAULT_DESCRIPTION =
  "runescapecn is an Old School RuneScape-themed UI component library built on shadcn/ui patterns. Pixel-perfect borders, authentic OSRS fonts, and beveled 3D shadows."

// Tags that must follow the current route; index.html only carries homepage values.
const titleSelectors = ['meta[property="og:title"]', 'meta[name="twitter:title"]']
const descriptionSelectors = [
  'meta[name="description"]',
  'meta[property="og:description"]',
  'meta[name="twitter:description"]',
]

function setContent(selectors: string[], value: string) {
  for (const selector of selectors) {
    document.querySelector(selector)?.setAttribute("content", value)
  }
}

function useHead(title?: string, description?: string) {
  const { pathname } = useLocation()

  useEffect(() => {
    const fullTitle = title ? `${title} | runescapecn` : DEFAULT_TITLE
    const url = SITE_URL + (pathname === "/" ? "/" : pathname.replace(/\/$/, ""))

    document.title = fullTitle
    setContent(titleSelectors, fullTitle)
    setContent(descriptionSelectors, description ?? DEFAULT_DESCRIPTION)
    setContent(['meta[property="og:url"]'], url)
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", url)
  }, [title, description, pathname])
}

export { useHead }
