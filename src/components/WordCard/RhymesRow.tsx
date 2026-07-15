"use client"

import { Hash } from "lucide-react"

interface RhymesRowProps {
  rhymes: string[]
  nearRhymes: string[]
  onWordClick: (word: string) => void
}

export default function RhymesRow({ rhymes, nearRhymes, onWordClick }: RhymesRowProps) {
  const useNearRhymes = rhymes.length < 3
  const words = useNearRhymes ? nearRhymes : rhymes
  const label = useNearRhymes ? "Rhymes & Near-Rhymes" : "Rhymes With"

  if (!words.length) return null

  return (
    <div className="mb-8">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
        <Hash className="w-4 h-4" />
        {label}
      </h3>
      <div className="flex flex-wrap gap-2">
        {words.slice(0, 6).map((w) => (
          <button
            key={w}
            onClick={() => onWordClick(w)}
            className="px-3.5 py-1.5 text-sm rounded-full bg-emerald-500/10 text-emerald-400
              hover:bg-emerald-500/20 transition-colors cursor-pointer font-medium"
          >
            {w}
          </button>
        ))}
      </div>
    </div>
  )
}
