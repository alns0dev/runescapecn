import { useState } from "react"

import {
  Chatbox,
  ChatboxInput,
  ChatboxLine,
  ChatboxMessages,
  ChatboxTab,
  ChatboxTabs,
} from "@/components/ui/chatbox"

const tabs = [
  { label: "All" },
  { label: "Game", status: "Filtered" },
  { label: "Public", status: "On" },
  { label: "Private", status: "Friends" },
  { label: "Clan", status: "On" },
  { label: "Trade", status: "On" },
]

export default function ChatboxDemo() {
  const [active, setActive] = useState("All")
  const [lines, setLines] = useState<string[]>([])
  const [draft, setDraft] = useState("")

  return (
    <Chatbox>
      <ChatboxMessages>
        <ChatboxLine>Welcome to Old School RuneScape.</ChatboxLine>
        <ChatboxLine channel="clan" name="[Iron Clan] Woox">
          anyone got a spare rune pouch?
        </ChatboxLine>
        <ChatboxLine channel="private" name="Zezima">
          buying gf 10k
        </ChatboxLine>
        <ChatboxLine channel="trade">Lynx Titan wishes to trade with you.</ChatboxLine>
        <ChatboxLine channel="public" name="B0aty">
          gz on 99 woodcutting!!
        </ChatboxLine>
        {lines.map((line, i) => (
          <ChatboxLine key={i} channel="public" name="Player">
            {line}
          </ChatboxLine>
        ))}
      </ChatboxMessages>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (!draft.trim()) return
          setLines((l) => [...l, draft.trim()])
          setDraft("")
        }}
      >
        <ChatboxInput value={draft} onChange={(e) => setDraft(e.target.value)} />
      </form>
      <ChatboxTabs>
        {tabs.map((t) => (
          <ChatboxTab
            key={t.label}
            active={active === t.label}
            status={t.status}
            onClick={() => setActive(t.label)}
          >
            {t.label}
          </ChatboxTab>
        ))}
      </ChatboxTabs>
    </Chatbox>
  )
}
