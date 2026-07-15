"use client"

import { useEffect, useState, useRef } from "react"
import { fetchSuggestions } from "@/lib/api/datamuse"

interface AutocompleteProps {
  query: string
  onSelect: (word: string) => void
  visible: boolean
}

export default function Autocomplete({ query, onSelect, visible }: AutocompleteProps) {
  const [suggestions, setSuggestions] = useState<string[]>([])
  const debounceRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => {
    if (!visible || query.length < 2) {
      setSuggestions([])
      return
    }

    if (debounceRef.current) clearTimeout(debounceRef.current)

    debounceRef.current = setTimeout(async () => {
      const results = await fetchSuggestions(query)
      const filtered = results.filter(
        (r) => r.toLowerCase() !== query.toLowerCase()
      )
      setSuggestions(filtered.slice(0, 5))
    }, 300)

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [query, visible])

  if (!suggestions.length) return null

  return (
    <div className="absolute bottom-full left-0 right-0 mb-2 z-50">
      <div className="bg-popover border border-border rounded-xl shadow-xl overflow-hidden">
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => {
              onSelect(s)
              setSuggestions([])
            }}
            className="w-full px-4 py-2 text-left text-sm hover:bg-accent/10 transition-colors
              text-foreground/80 hover:text-foreground"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}
