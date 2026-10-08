import * as React from "react"

import { cn } from "@/lib/utils"

const orbColors = {
  hitpoints: "#c41a1a",
  prayer: "#3ad0e8",
  run: "#d8b02a",
  special: "#3a8ae8",
  poisoned: "#2fa52f",
  venomed: "#1e4d3a",
} as const

export interface OrbProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: keyof typeof orbColors
  value: number
  max?: number
  /** Icon or glyph drawn on top of the orb fill. */
  icon?: React.ReactNode
}

// OSRS colors the orb number by how full it is: green → yellow → red.
function orbValueColor(percentage: number) {
  if (percentage > 75) return "text-[#00ff00]"
  if (percentage > 35) return "text-[#ffff00]"
  return "text-[#ff0000]"
}

const Orb = React.forwardRef<HTMLDivElement, OrbProps>(
  ({ className, type = "hitpoints", value, max = 99, icon, ...props }, ref) => {
    const clipId = React.useId()
    const safeMax = max > 0 ? max : 99
    const safeValue = Math.min(Math.max(value, 0), safeMax)
    const percentage = (safeValue / safeMax) * 100
    // Inner disc spans y=4..28; fill rises from the bottom.
    const fillTop = 4 + 24 * (1 - percentage / 100)

    return (
      <div
        ref={ref}
        role="meter"
        aria-label={type}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={safeValue}
        className={cn(
          "inline-flex items-center gap-0 font-[family-name:var(--font-rs-bold)]",
          className
        )}
        {...props}
      >
        <span
          className={cn(
            "min-w-9 border-2 border-r-0 border-black bg-[#2b251c] px-1 text-right text-base leading-6 [text-shadow:_1px_1px_0_#000]",
            orbValueColor(percentage)
          )}
        >
          {safeValue}
        </span>
        <span className="relative inline-flex h-10 w-10 items-center justify-center">
          <svg viewBox="0 0 32 32" shapeRendering="crispEdges" className="absolute inset-0 h-full w-full">
            <defs>
              <clipPath id={clipId}>
                <circle cx="16" cy="16" r="12" />
              </clipPath>
            </defs>
            <circle cx="16" cy="16" r="15" fill="#5d5447" stroke="#000" strokeWidth="2" />
            <circle cx="16" cy="16" r="12" fill="#1a1a1a" />
            <rect
              x="0"
              y={fillTop}
              width="32"
              height="32"
              fill={orbColors[type]}
              clipPath={`url(#${clipId})`}
            />
            <circle cx="16" cy="16" r="12" fill="none" stroke="#000" strokeWidth="1" />
          </svg>
          {icon && (
            <span className="relative text-sm text-white [text-shadow:_1px_1px_0_#000]">
              {icon}
            </span>
          )}
        </span>
      </div>
    )
  }
)
Orb.displayName = "Orb"

export { Orb, orbColors }
