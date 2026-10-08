import { Link } from "react-router-dom"
import { Github, Star } from "lucide-react"

import { useGithubStars } from "@/hooks/use-github-stars"
import { firstComponentSlug } from "@/docs/registry"
import { ThemeSwitcher } from "@/components/theme-switcher"

function SiteNavLinks() {
  const stars = useGithubStars("alns0dev/runescapecn")

  return (
    <div className="flex items-center gap-3">
      <div className="hidden sm:block">
        <ThemeSwitcher />
      </div>
      <Link
        to={`/docs/components/${firstComponentSlug}`}
        className="text-base text-rs-brown-light hover:text-rs-yellow font-[family-name:var(--font-rs-bold)] transition-none"
      >
        Docs
      </Link>
      <Link
        to="/why"
        className="text-base text-rs-brown-light hover:text-rs-yellow font-[family-name:var(--font-rs-bold)] transition-none"
      >
        Why
      </Link>
      <Link
        to="/showcase"
        className="text-base text-rs-brown-light hover:text-rs-yellow font-[family-name:var(--font-rs-bold)] transition-none"
      >
        Showcase
      </Link>
      <a
        href="https://github.com/alns0dev/runescapecn"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1.5 text-rs-brown-light hover:text-rs-yellow transition-none"
      >
        <Github className="h-5 w-5" />
        {stars !== null && (
          <span className="flex items-center gap-0.5 text-base font-[family-name:var(--font-rs-bold)]">
            <Star className="h-3.5 w-3.5 fill-current" />
            {stars}
          </span>
        )}
      </a>
    </div>
  )
}

export { SiteNavLinks }
