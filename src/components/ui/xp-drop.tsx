import * as React from "react"

import { cn } from "@/lib/utils"

export interface XpDropProps extends React.HTMLAttributes<HTMLSpanElement> {
  amount: number
  /** Skill icon or glyph shown before the number. */
  icon?: React.ReactNode
}

/**
 * A single XP drop that floats up and disappears. Re-render with a new `key`
 * to fire another drop. Stepped timing keeps the motion choppy like the game.
 */
const XpDrop = React.forwardRef<HTMLSpanElement, XpDropProps>(
  ({ className, amount, icon, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(
        "pointer-events-none inline-flex items-center gap-1 text-base text-white font-[family-name:var(--font-rs)] [text-shadow:_1px_1px_0_#000] [animation:rs-xp-drop_1.6s_steps(16)_forwards] motion-reduce:animate-none",
        className
      )}
      {...props}
    >
      {icon}
      <span>+{amount.toLocaleString()}</span>
    </span>
  )
)
XpDrop.displayName = "XpDrop"

export { XpDrop }
