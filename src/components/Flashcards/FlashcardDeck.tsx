"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Volume2 } from "lucide-react"
import { useStore } from "@/lib/store"
import { getDueWords, calculateNextReview } from "@/lib/review"
import { updateVocabularyWord } from "@/lib/storage/db"
import { speakText } from "@/lib/speech/tts"
import { Button } from "@/components/ui/button"

export default function FlashcardDeck() {
  const savedWords = useStore((s) => s.savedWords)
  const updateSavedWord = useStore((s) => s.updateSavedWord)
  const speechRate = useStore((s) => s.speechRate)

  const [dueWords, setDueWords] = useState<string[]>([])
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)

  useEffect(() => {
    const due = getDueWords(savedWords)
    setDueWords(due)
    setIndex(0)
    setFlipped(false)
  }, [savedWords])

  if (!dueWords.length) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground/60 text-base">
          {savedWords.length === 0
            ? "Save words first to review them here."
            : "All caught up! No words due for review."}
        </p>
      </div>
    )
  }

  const currentWord = dueWords[index]
  const currentData = savedWords.find((w) => w.word === currentWord)

  const handleQuality = async (quality: number) => {
    if (!currentData) return
    const { level, nextReviewDate } = calculateNextReview(
      currentData.reviewLevel,
      quality
    )
    await updateVocabularyWord(currentWord, { reviewLevel: level, nextReviewDate })
    updateSavedWord(currentWord, { reviewLevel: level, nextReviewDate })
    setFlipped(false)
    if (index < dueWords.length - 1) {
      setIndex((i) => i + 1)
    } else {
      const due = getDueWords(savedWords.filter(w => w.word !== currentWord))
      setDueWords(due)
    }
  }

  return (
    <div className="flex flex-col items-center gap-8 py-6">
      <div className="text-sm text-muted-foreground font-medium">
        {index + 1} / {dueWords.length}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentWord}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          className="w-full max-w-sm cursor-pointer"
          onClick={() => setFlipped(!flipped)}
        >
          <div
            className={`relative w-full min-h-[240px] rounded-2xl border-2 p-10
              flex flex-col items-center justify-center text-center transition-all duration-300
              ${flipped ? "bg-accent/5 border-accent/30" : "bg-card border-border"}`}
          >
            <p className="text-2xl font-bold text-foreground mb-2">
              {flipped
                ? currentData?.result?.meanings[0]?.definitions[0]?.definition || "No definition"
                : currentWord}
            </p>
            {flipped && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  speakText(currentWord, "en-US", speechRate)
                }}
                className="mt-4 flex items-center gap-2 text-sm text-muted-foreground
                  hover:text-accent transition-colors"
                aria-label={`Pronounce ${currentWord}`}
              >
                <Volume2 className="w-4 h-4" />
                Tap to hear
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {flipped && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center gap-4"
        >
          <p className="text-sm text-muted-foreground">How well did you remember?</p>
          <div className="flex gap-2">
            {[
              { label: "1", desc: "Forgot" },
              { label: "2", desc: "Hard" },
              { label: "3", desc: "Okay" },
              { label: "4", desc: "Easy" },
              { label: "5", desc: "Perfect" },
            ].map(({ label, desc }) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuality(Number(label))}
                  className="w-12 h-12 rounded-xl text-lg font-bold"
                >
                  {label}
                </Button>
                <span className="text-[10px] text-muted-foreground/50">{desc}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {!flipped && (
        <p className="text-sm text-muted-foreground/40">
          Tap card to reveal definition
        </p>
      )}
    </div>
  )
}
