"use client"

import { useEffect, useState } from "react"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { useStore } from "@/lib/store"
import { BookOpen, Mic, Star, History } from "lucide-react"

interface CommandPaletteProps {
  onWordSelect: (word: string) => void
}

export default function CommandPalette({ onWordSelect }: CommandPaletteProps) {
  const [open, setOpen] = useState(false)
  const history = useStore((s) => s.history)
  const savedWords = useStore((s) => s.savedWords)

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((prev) => !prev)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const recentWords = [...new Set(history.slice(0, 10).map((h) => h.word))]

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Search words, history, vocabulary..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        {savedWords.length > 0 && (
          <CommandGroup heading="My Vocabulary">
            {savedWords.slice(0, 5).map((w) => (
              <CommandItem
                key={w.word}
                onSelect={() => {
                  onWordSelect(w.word)
                  setOpen(false)
                }}
              >
                <Star className="w-4 h-4 mr-2 text-yellow-500" />
                {w.word}
              </CommandItem>
            ))}
          </CommandGroup>
        )}
        {recentWords.length > 0 && (
          <CommandGroup heading="Recent Lookups">
            {recentWords.map((word) => {
              const entry = history.find((h) => h.word === word)
              return (
                <CommandItem
                  key={word}
                  onSelect={() => {
                    onWordSelect(word)
                    setOpen(false)
                  }}
                >
                  {entry?.mode === "pronunciation" ? (
                    <Mic className="w-4 h-4 mr-2 text-emerald-400" />
                  ) : (
                    <BookOpen className="w-4 h-4 mr-2 text-accent" />
                  )}
                  {word}
                </CommandItem>
              )
            })}
          </CommandGroup>
        )}
      </CommandList>
    </CommandDialog>
  )
}
