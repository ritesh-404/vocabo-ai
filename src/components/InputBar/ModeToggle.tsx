"use client"

import { BookOpen, Mic } from "lucide-react"
import { useStore, type LookupMode } from "@/lib/store"

export default function ModeToggle() {
  const mode = useStore((s) => s.currentMode)
  const setMode = useStore((s) => s.setCurrentMode)

  return (
    <div className="flex items-center bg-muted rounded-lg p-0.5">
      <button
        onClick={() => setMode("meaning")}
        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-md font-medium transition-all ${
          mode === "meaning"
            ? "bg-background text-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <BookOpen className="w-3.5 h-3.5" />
        Learn Meaning
      </button>
      <button
        onClick={() => setMode("pronunciation")}
        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-md font-medium transition-all ${
          mode === "pronunciation"
            ? "bg-background text-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <Mic className="w-3.5 h-3.5" />
        Pronunciation
      </button>
    </div>
  )
}
