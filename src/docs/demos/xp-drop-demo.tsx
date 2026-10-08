import { useState } from "react"

import { Button } from "@/components/ui/button"
import { XpDrop } from "@/components/ui/xp-drop"

export default function XpDropDemo() {
  const [drops, setDrops] = useState<{ id: number; amount: number }[]>([])

  return (
    <div className="flex items-end gap-6">
      <Button
        onClick={() =>
          setDrops((d) => [...d.slice(-4), { id: Date.now(), amount: 50 + Math.floor(Math.random() * 400) }])
        }
      >
        Chop Tree
      </Button>
      <div className="relative h-24 w-32 border-2 border-black bg-rs-brown-dark">
        {drops.map((drop) => (
          <XpDrop
            key={drop.id}
            amount={drop.amount}
            icon="🪓"
            className="absolute bottom-1 right-2"
          />
        ))}
      </div>
    </div>
  )
}
