import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

function SiteFooter() {
  return (
    <footer className="border-t-2 border-black bg-rs-brown-dark/80">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row md:items-center justify-center md:justify-start gap-1 md:gap-3 py-3 px-4 md:px-8">
        <p className="text-base text-rs-brown-light flex items-center gap-2">
          <span>
            Built by{" "}
            <a
              href="https://x.com/alns0_"
              target="_blank"
              rel="noopener noreferrer"
              className="text-rs-orange hover:text-rs-yellow underline underline-offset-4"
            >
              alns0
            </a>
          </span>
          <span className="text-rs-brown-light/70">|</span>
          <Tooltip>
            <TooltipTrigger asChild>
              <span className="cursor-help text-rs-green">
                Level 99 Development
              </span>
            </TooltipTrigger>
            <TooltipContent side="top">
              <p>13,034,431 xp</p>
            </TooltipContent>
          </Tooltip>
        </p>
        <p className="text-sm text-rs-brown-light/90">
          Disclaimer: runescapecn is not affiliated with Jagex or RuneScape.
          This is a developer tribute project inspired by the game.
        </p>
      </div>
    </footer>
  )
}

export { SiteFooter }
