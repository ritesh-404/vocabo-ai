"use client"

import { Star, Search, Trash2, Download } from "lucide-react"
import { useStore } from "@/lib/store"
import { deleteVocabularyWord } from "@/lib/storage/db"
import { getDifficulty } from "@/data/frequency"
import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"

interface MyVocabularyProps {
  onWordSelect: (word: string) => void
}

export default function MyVocabulary({ onWordSelect }: MyVocabularyProps) {
  const savedWords = useStore((s) => s.savedWords)
  const removeSavedWord = useStore((s) => s.removeSavedWord)
  const [search, setSearch] = useState("")
  const [difficultyFilter, setDifficultyFilter] = useState<string>("all")

  const filtered = useMemo(
    () =>
      savedWords.filter((w) => {
        const matchesSearch = w.word
          .toLowerCase()
          .includes(search.toLowerCase())
        const matchesDifficulty =
          difficultyFilter === "all" || w.difficulty === difficultyFilter
        return matchesSearch && matchesDifficulty
      }),
    [savedWords, search, difficultyFilter]
  )

  const handleDelete = async (e: React.MouseEvent, word: string) => {
    e.stopPropagation()
    await deleteVocabularyWord(word)
    removeSavedWord(word)
  }

  const handleExport = () => {
    const csv = [
      "Word,Note,Timestamp,Difficulty",
      ...savedWords.map(
        (w) =>
          `${w.word},"${(w.note || "").replace(/"/g, '""')}","${new Date(w.timestamp).toLocaleDateString()}",${w.difficulty}`
      ),
    ].join("\n")

    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "wordforge-vocabulary.csv"
    a.click()
    URL.revokeObjectURL(url)
  }

  const difficultyColors: Record<string, string> = {
    beginner: "text-green-500 bg-green-500/10",
    intermediate: "text-yellow-500 bg-yellow-500/10",
    advanced: "text-orange-500 bg-orange-500/10",
    academic: "text-red-500 bg-red-500/10",
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-border space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search vocabulary..."
            className="w-full pl-10 pr-3 py-2.5 bg-muted/50 border border-border rounded-xl
              text-sm text-foreground placeholder:text-muted-foreground/50
              focus:outline-none focus:ring-1 focus:ring-accent/50"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["all", "beginner", "intermediate", "advanced", "academic"].map(
            (d) => (
              <button
                key={d}
                onClick={() => setDifficultyFilter(d)}
                className={`px-2.5 py-1 text-xs rounded-lg capitalize transition-colors font-medium
                  ${
                    difficultyFilter === d
                      ? "bg-accent/15 text-accent"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
              >
                {d === "all" ? "All" : d}
              </button>
            )
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {filtered.map((w) => (
          <div
            key={w.word}
            onClick={() => onWordSelect(w.word)}
            className="flex items-center gap-3 px-4 py-3 hover:bg-accent/5 transition-colors cursor-pointer group"
          >
            <Star className="w-4 h-4 text-yellow-500 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground/80 font-medium truncate">{w.word}</p>
              {w.note && (
                <p className="text-xs text-muted-foreground/50 truncate mt-0.5">
                  {w.note}
                </p>
              )}
            </div>
            <span
              className={`text-[10px] px-2 py-0.5 rounded-full uppercase font-semibold ${difficultyColors[w.difficulty]}`}
            >
              {w.difficulty[0]}
            </span>
            <button
              onClick={(e) => handleDelete(e, w.word)}
              className="opacity-0 group-hover:opacity-100 transition-opacity
                p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10"
              aria-label={`Remove ${w.word}`}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
        {!filtered.length && (
          <p className="text-sm text-muted-foreground/50 text-center py-12">
            {savedWords.length === 0
              ? 'Save words with the star button'
              : "No matches"}
          </p>
        )}
      </div>

      {savedWords.length > 0 && (
        <div className="p-4 border-t border-border">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleExport}
            className="w-full text-sm text-muted-foreground hover:text-foreground"
          >
            <Download className="w-4 h-4 mr-2" />
            Export as CSV
          </Button>
        </div>
      )}
    </div>
  )
}
