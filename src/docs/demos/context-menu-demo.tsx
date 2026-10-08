import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSub,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
  ContextMenuCheckboxItem,
  ContextMenuTarget,
} from "@/components/ui/context-menu"
import { useState } from "react"

export default function ContextMenuDemo() {
  const [autoRetaliate, setAutoRetaliate] = useState(true)

  return (
    <div className="space-y-6">
      <div>
        <p className="text-base text-rs-brown-light mb-3 font-[family-name:var(--font-rs-bold)]">
          Right-click the area below
        </p>
        <ContextMenu>
          <ContextMenuTrigger className="flex h-[150px] w-full items-center justify-center border-2 border-black border-dashed bg-rs-brown-dark text-rs-orange">
            Right-click here (NPC: Guard)
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuLabel>Choose Option</ContextMenuLabel>
            <ContextMenuItem>
              Attack<ContextMenuTarget kind="npc">Guard</ContextMenuTarget>
              <span className="ml-1 text-[#00ff00]">(level-21)</span>
            </ContextMenuItem>
            <ContextMenuItem>
              Talk-to<ContextMenuTarget kind="npc">Guard</ContextMenuTarget>
            </ContextMenuItem>
            <ContextMenuItem>
              Pickpocket<ContextMenuTarget kind="npc">Guard</ContextMenuTarget>
            </ContextMenuItem>
            <ContextMenuItem>
              Take<ContextMenuTarget kind="item">Bones</ContextMenuTarget>
            </ContextMenuItem>
            <ContextMenuItem>
              Cast<ContextMenuTarget kind="spell">Wind Strike</ContextMenuTarget>
              <span className="ml-1 text-white">-&gt;</span>
              <ContextMenuTarget kind="npc">Guard</ContextMenuTarget>
            </ContextMenuItem>
            <ContextMenuSub>
              <ContextMenuSubTrigger>More options</ContextMenuSubTrigger>
              <ContextMenuSubContent>
                <ContextMenuItem>
                  Follow<ContextMenuTarget kind="player">Zezima</ContextMenuTarget>
                </ContextMenuItem>
                <ContextMenuItem>
                  Examine<ContextMenuTarget kind="scenery">Oak tree</ContextMenuTarget>
                </ContextMenuItem>
              </ContextMenuSubContent>
            </ContextMenuSub>
            <ContextMenuCheckboxItem
              checked={autoRetaliate}
              onCheckedChange={setAutoRetaliate}
            >
              Auto Retaliate
            </ContextMenuCheckboxItem>
            <ContextMenuItem>Cancel</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </div>
    </div>
  )
}
