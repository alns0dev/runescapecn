import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * OSRS stack text: yellow below 100K, white "K" below 10M, green "M" from 10M.
 */
function formatStack(quantity: number) {
  if (quantity < 100_000) return { text: String(quantity), color: "text-[#ffff00]" }
  if (quantity < 10_000_000)
    return { text: `${Math.floor(quantity / 1_000)}K`, color: "text-white" }
  return { text: `${Math.floor(quantity / 1_000_000)}M`, color: "text-[#00ff80]" }
}

const Inventory = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      role="grid"
      className={cn(
        "grid w-fit grid-cols-4 gap-0.5 rs-stone-bg rs-border p-1.5",
        className
      )}
      {...props}
    />
  )
)
Inventory.displayName = "Inventory"

export interface InventorySlotProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Stack size; hidden when 1 or less (single items show no number in OSRS). */
  quantity?: number
  selected?: boolean
}

const InventorySlot = React.forwardRef<HTMLButtonElement, InventorySlotProps>(
  ({ className, quantity, selected, children, ...props }, ref) => {
    const stack = quantity !== undefined && quantity > 1 ? formatStack(quantity) : null

    return (
      <button
        ref={ref}
        type="button"
        role="gridcell"
        aria-selected={selected}
        className={cn(
          "relative flex h-9 w-10 items-center justify-center bg-black/20 text-xl transition-none cursor-pointer hover:bg-black/30 aria-selected:outline aria-selected:outline-1 aria-selected:outline-white",
          className
        )}
        {...props}
      >
        {children}
        {stack && (
          <span
            className={cn(
              "pointer-events-none absolute left-0.5 top-0 text-sm leading-none font-[family-name:var(--font-rs)] [text-shadow:_1px_1px_0_#000]",
              stack.color
            )}
          >
            {stack.text}
          </span>
        )}
      </button>
    )
  }
)
InventorySlot.displayName = "InventorySlot"

export { Inventory, InventorySlot, formatStack }
