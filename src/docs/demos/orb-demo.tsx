import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Orb } from "@/components/ui/orb"

export default function OrbDemo() {
  const [hp, setHp] = useState(99)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-6">
        <Orb type="hitpoints" value={hp} icon="♥" />
        <Orb type="prayer" value={70} icon="✦" />
        <Orb type="run" value={100} max={100} icon="»" />
        <Orb type="special" value={25} max={100} icon="⚔" />
      </div>
      <div className="flex flex-wrap items-center gap-6">
        <Orb type="poisoned" value={41} icon="♥" />
        <Orb type="venomed" value={12} icon="♥" />
      </div>
      <div className="flex gap-2">
        <Button size="sm" variant="destructive" onClick={() => setHp((v) => Math.max(0, v - 13))}>
          Take Hit
        </Button>
        <Button size="sm" onClick={() => setHp(99)}>
          Eat Shark
        </Button>
      </div>
    </div>
  )
}
