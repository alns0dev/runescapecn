import { useState } from "react"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { applyTheme, readTheme, themes, type ThemeName } from "@/lib/themes"

function ThemeSwitcher() {
  const [theme, setTheme] = useState<ThemeName>(readTheme)

  return (
    <Select
      value={theme}
      onValueChange={(value) => {
        setTheme(value as ThemeName)
        applyTheme(value as ThemeName)
      }}
    >
      <SelectTrigger aria-label="Theme" className="h-8 w-32 text-sm">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {themes.map((t) => (
          <SelectItem key={t.value} value={t.value}>
            {t.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export { ThemeSwitcher }
