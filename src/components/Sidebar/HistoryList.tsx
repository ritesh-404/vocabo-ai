"use client"

import { X, Search, BookOpen, Mic, Trash2 } from "lucide-react"
import { useStore } from "@/lib/store"
import { deleteHistoryEntry, clearAllHistory } from "@/lib/storage/db"
import { useState, useMemo } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

interface HistoryListProps {
  onWordSelect: (word: string) => void
}

export default function HistoryList({ onWordSelect }: HistoryListProps) {
  const history = useStore((s) => s.history)
  const removeHistoryEntry = useStore((s) => s.removeHistoryEntry)
  const clearHistory = useStore((s) => s.clearHistory)
  const [search, setSearch] = useState("")
  const [confirmOpen, setConfirmOpen] = useState(false)

  const filtered = useMemo(
    () =>
      history.filter((e) =>
        e.word.toLowerCase().includes(search.toLowerCase())
      ),
    [history, search]
  )

  const groups = useMemo(() => {
    const now = new Date()
    const today = now.toDateString()
    const yesterday = new Date(now.getTime() - 86400000).toDateString()

    const grouped: Record<string, typeof filtered> = {
      Today: [],
      Yesterday: [],
      "This Week": [],
      Earlier: [],
    }

    filtered.forEach((entry) => {
      const date = new Date(entry.timestamp).toDateString()
      const diffDays = Math.floor(
        (now.getTime() - entry.timestamp) / 86400000
      )
      if (date === today) grouped["Today"].push(entry)
      else if (date === yesterday) grouped["Yesterday"].push(entry)
      else if (diffDays < 7) grouped["This Week"].push(entry)
      else grouped["Earlier"].push(entry)
    })

    Object.keys(grouped).forEach((k) => {
      if (!grouped[k].length) delete grouped[k]
    })

    return grouped
  }, [filtered])

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation()
    await deleteHistoryEntry(id)
    removeHistoryEntry(id)
  }

  const handleClearAll = async () => {
    await clearAllHistory()
    clearHistory()
    setConfirmOpen(false)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search history..."
            className="w-full pl-10 pr-3 py-2.5 bg-muted/50 border border-border rounded-xl
              text-sm text-foreground placeholder:text-muted-foreground/50
              focus:outline-none focus:ring-1 focus:ring-accent/50"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {Object.entries(groups).map(([group, entries]) => (
          <div key={group} className="px-3 py-3">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1">
              {group}
            </p>
            {entries.map((entry) => (
              <div
                key={entry.id}
                onClick={() => onWordSelect(entry.word)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl
                  hover:bg-accent/5 transition-colors cursor-pointer group"
              >
                {entry.mode === "pronunciation" ? (
                  <Mic className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <BookOpen className="w-4 h-4 text-accent shrink-0" />
                )}
                <span className="text-sm text-foreground/80 font-medium truncate flex-1">
                  {entry.word}
                </span>
                <button
                  onClick={(e) => handleDelete(e, entry.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity
                    p-1 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                  aria-label={`Delete ${entry.word}`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        ))}
        {!filtered.length && (
          <p className="text-sm text-muted-foreground/50 text-center py-12">
            {history.length === 0
              ? "No lookups yet"
              : "No matches found"}
          </p>
        )}
      </div>

      {history.length > 0 && (
        <div className="p-4 border-t border-border">
          <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setConfirmOpen(true)}
              className="w-full text-sm text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear all history
            </Button>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Clear history?</DialogTitle>
                <DialogDescription>
                  This action cannot be undone. All lookup history will be permanently deleted.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="outline" size="sm" onClick={() => setConfirmOpen(false)}>
                  Cancel
                </Button>
                <Button variant="destructive" size="sm" onClick={handleClearAll}>
                  Clear
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      )}
    </div>
  )
}
