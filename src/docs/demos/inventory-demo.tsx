import { useState } from "react"

import { Inventory, InventorySlot } from "@/components/ui/inventory"

const items: { icon: string; name: string; quantity?: number }[] = [
  { icon: "🪙", name: "Coins", quantity: 2_147_000_000 },
  { icon: "🐟", name: "Shark", quantity: 1 },
  { icon: "🐟", name: "Shark", quantity: 1 },
  { icon: "🧪", name: "Prayer potion(4)" },
  { icon: "🔥", name: "Fire rune", quantity: 4_250 },
  { icon: "🌊", name: "Water rune", quantity: 250_000 },
  { icon: "🗡️", name: "Dragon dagger(p++)" },
  { icon: "🦴", name: "Dragon bones", quantity: 1 },
]

export default function InventoryDemo() {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <Inventory>
      {Array.from({ length: 28 }, (_, i) => {
        const item = items[i]
        return (
          <InventorySlot
            key={i}
            title={item?.name}
            aria-label={item?.name ?? "Empty slot"}
            quantity={item?.quantity}
            selected={selected === i}
            onClick={() => setSelected(item ? i : null)}
          >
            {item?.icon}
          </InventorySlot>
        )
      })}
    </Inventory>
  )
}
