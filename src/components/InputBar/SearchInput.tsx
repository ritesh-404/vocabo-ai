"use client"

import { useState, useRef, useEffect } from "react"
import { ArrowRight, Loader2, BookOpen, Mic } from "lucide-react"
import Autocomplete from "./Autocomplete"
import { useStore } from "@/lib/store"
import { lookupWord } from "@/lib/lookup"
import { speakText } from "@/lib/speech/tts"

export default function SearchInput() {
  const [input, setInput] = useState("")
  const [showSuggestions, setShowSuggestions] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const mode        = useStore((s) => s.currentMode)
  const setMode     = useStore((s) => s.setCurrentMode)
  const isLoading   = useStore((s) => s.isLoading)
  const setIsLoading  = useStore((s) => s.setIsLoading)
  const setCurrentResult = useStore((s) => s.setCurrentResult)
  const setError    = useStore((s) => s.setError)
  const addHistoryEntry = useStore((s) => s.addHistoryEntry)
  const speechRate  = useStore((s) => s.speechRate)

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
    <div className="flex items-center gap-2">
      {/* Mode toggle — compact pill */}
      <div className="flex items-center gap-0.5 bg-muted/70 rounded-xl p-1 shrink-0 border border-border">
        <button
          onClick={() => setMode("meaning")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all
            ${mode === "meaning"
              ? "bg-background text-foreground shadow-sm border border-border"
              : "text-muted-foreground hover:text-foreground"
            }`}
        >
          <BookOpen className="w-3 h-3" />
          <span className="hidden sm:inline">Meaning</span>
        </button>
        <button
          onClick={() => setMode("pronunciation")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all
            ${mode === "pronunciation"
              ? "bg-background text-foreground shadow-sm border border-border"
              : "text-muted-foreground hover:text-foreground"
            }`}
        >
          <Mic className="w-3 h-3" />
          <span className="hidden sm:inline">Pronounce</span>
        </button>
      </div>

      {/* Input wrapper */}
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

        <div className={`flex items-center gap-3 bg-card border rounded-xl px-4 transition-all
          ${showSuggestions && input ? "rounded-b-none border-b-transparent" : ""}
          focus-within:border-accent/40 focus-within:ring-2 focus-within:ring-accent/10`}>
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
              if (e.key === "Enter" && !e.nativeEvent.isComposing) handleSubmit()
            }}
            placeholder={
              mode === "meaning"
                ? "Search a word…"
                : "Pronounce a word…"
            }
            className="flex-1 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/40
              bg-transparent focus:outline-none"
            aria-label="Search word"
          />

          {/* Submit button */}
          <button
            onClick={() => handleSubmit()}
            disabled={isLoading || !input.trim()}
            className={`flex items-center justify-center w-8 h-8 rounded-lg shrink-0
              transition-all
              ${input.trim() && !isLoading
                ? "bg-accent text-accent-foreground hover:bg-accent/90 shadow-sm"
                : "bg-muted text-muted-foreground cursor-not-allowed"
              }`}
            aria-label="Look up word"
          >
            {isLoading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <ArrowRight className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
