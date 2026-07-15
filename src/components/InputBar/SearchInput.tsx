"use client"

import { useState, useRef, useEffect } from "react"
import { Send, Loader2 } from "lucide-react"
import ModeToggle from "./ModeToggle"
import Autocomplete from "./Autocomplete"
import { useStore } from "@/lib/store"
import { lookupWord } from "@/lib/lookup"
import { speakText } from "@/lib/speech/tts"

export default function SearchInput() {
  const [input, setInput] = useState("")
  const [showSuggestions, setShowSuggestions] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const mode = useStore((s) => s.currentMode)
  const isLoading = useStore((s) => s.isLoading)
  const setIsLoading = useStore((s) => s.setIsLoading)
  const setCurrentResult = useStore((s) => s.setCurrentResult)
  const setError = useStore((s) => s.setError)
  const addHistoryEntry = useStore((s) => s.addHistoryEntry)
  const speechRate = useStore((s) => s.speechRate)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement !== inputRef.current) {
        e.preventDefault()
        inputRef.current?.focus()
      }
      if (e.key === "Escape") {
        setCurrentResult(null)
        setInput("")
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [setCurrentResult])

  const handleSubmit = async (word?: string) => {
    const query = (word || input).trim()
    if (!query || isLoading) return

    setIsLoading(true)
    setError(null)
    setShowSuggestions(false)

    try {
      const result = await lookupWord(query, mode)
      if (result) {
        setCurrentResult(result)
        addHistoryEntry({
          id: `${query}-${Date.now()}`,
          word: result.word,
          mode,
          timestamp: Date.now(),
          result,
        })
        if (mode === "pronunciation") {
          speakText(result.word, "en-US", speechRate)
        }
      } else {
        setError(`Could not find "${query}". Try another word.`)
      }
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex items-center gap-3">
      <ModeToggle />
      <div className="relative flex-1">
        <Autocomplete
          query={input}
          visible={showSuggestions}
          onSelect={(word) => {
            setInput(word)
            setShowSuggestions(false)
            handleSubmit(word)
          }}
        />
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value)
            setShowSuggestions(true)
          }}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSubmit()
          }}
          placeholder={
            mode === "meaning"
              ? "Type a word to learn its meaning…"
              : "Type a word to hear how it's pronounced…"
          }
          className="w-full px-4 py-3 bg-muted/50 border border-border rounded-xl
            text-sm text-foreground placeholder:text-muted-foreground/50
            focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-transparent
            transition-all"
        />
      </div>
      <button
        onClick={() => handleSubmit()}
        disabled={isLoading || !input.trim()}
        className="flex items-center justify-center w-10 h-10 rounded-xl
          bg-accent text-accent-foreground hover:bg-accent/90
          disabled:opacity-40 disabled:cursor-not-allowed
          transition-all shrink-0"
        aria-label="Look up word"
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Send className="w-4 h-4" />
        )}
      </button>
    </div>
  )
}
