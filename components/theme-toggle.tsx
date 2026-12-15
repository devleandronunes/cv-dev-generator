"use client"

import { useSyncExternalStore } from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

const translations = {
  en: {
    light: "Switch to light theme",
    dark: "Switch to dark theme",
  },
  pt: {
    light: "Mudar para o tema claro",
    dark: "Mudar para o tema escuro",
  },
}

const subscribe = () => () => {}

export function ThemeToggle({ language }: { language: "en" | "pt" }) {
  const { resolvedTheme, setTheme } = useTheme()
  // O tema salvo só existe no navegador; no servidor vale o padrão escuro
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false)
  const isDark = !hydrated || resolvedTheme !== "light"
  const label = isDark ? translations[language].light : translations[language].dark

  return (
    <Button variant="outline" size="sm" onClick={() => setTheme(isDark ? "light" : "dark")} aria-label={label} title={label}>
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  )
}
