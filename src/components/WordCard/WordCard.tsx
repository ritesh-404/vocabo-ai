"use client"

import { motion } from "framer-motion"
import { Star, Pencil, Clock } from "lucide-react"
import WordHeader from "./WordHeader"
import MeaningsSection from "./MeaningsSection"
import HindiMeaningsSection from "./HindiMeaningsSection"
import ExampleSentences from "./ExampleSentences"
import PronunciationBreakdown from "./PronunciationBreakdown"
import RhymesRow from "./RhymesRow"
import { useStore, type WordResult } from "@/lib/store"
import { speakText, stopSpeaking } from "@/lib/speech/tts"
import { saveVocabularyWord, updateVocabularyWord } from "@/lib/storage/db"
import { getDifficulty } from "@/data/frequency"
import { findConfusable } from "@/data/confusable"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"

interface WordCardProps {
  result: WordResult
  onWordClick: (word: string) => void
}

export default function WordCard({ result, onWordClick }: WordCardProps) {
  const mode = useStore((s) => s.currentMode)
  const speechRate = useStore((s) => s.speechRate)
  const isPlaying = useStore((s) => s.isPlaying)
  const setIsPlaying = useStore((s) => s.setIsPlaying)
  const savedWords = useStore((s) => s.savedWords)
  const addSavedWord = useStore((s) => s.addSavedWord)
  const updateSavedWord = useStore((s) => s.updateSavedWord)

  const [note, setNote] = useState("")
  const [showNoteInput, setShowNoteInput] = useState(false)

  const isSaved = savedWords.some((w) => w.word === result.word)
  const difficulty = getDifficulty(result.word)
  const confusable = findConfusable(result.word)
  const pos = result.meanings[0]?.partOfSpeech

  const handlePlayWord = () => {
    if (isPlaying === result.word) {
      stopSpeaking()
      setIsPlaying(null)
    } else {
      setIsPlaying(result.word)
      speakText(result.word, "en-US", speechRate, () =>
        setIsPlaying(null)
      )
    }
  }

  const handleSave = async () => {
    if (isSaved) return
    const saved: import("@/lib/store").SavedWord = {
      word: result.word,
      note,
      timestamp: Date.now(),
      result,
      difficulty,
      reviewLevel: 0,
      nextReviewDate: Date.now(),
    }
    await saveVocabularyWord(saved)
    addSavedWord(saved)
  }

  const handleSaveNote = async () => {
    await updateVocabularyWord(result.word, { note })
    updateSavedWord(result.word, { note })
    setShowNoteInput(false)
  }

  const renderMeanings = () => (
    <>
      <MeaningsSection
        synonyms={result.synonyms}
        definitions={result.meanings[0]?.definitions || []}
        onWordClick={onWordClick}
      />
      <HindiMeaningsSection meanings={result.hindiMeanings} />
      <ExampleSentences
        word={result.word}
        examples={result.meanings[0]?.definitions || []}
      />
    </>
  )

  const renderPronunciation = () => (
    <>
      <PronunciationBreakdown
        word={result.word}
        phonetic={result.phonetic}
      />
      <RhymesRow
        rhymes={result.rhymes}
        nearRhymes={result.nearRhymes}
        onWordClick={onWordClick}
      />
    </>
  )

  const multiPos = result.meanings.length > 1
  const [activePos, setActivePos] = useState(0)

  const currentMeaning = multiPos ? result.meanings[activePos] : result.meanings[0]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto"
    >
      <div className="bg-card border border-border rounded-2xl p-8 md:p-10">
        <WordHeader
          word={result.word}
          phonetic={result.phonetic}
          partOfSpeech={multiPos ? undefined : pos}
          isAiGenerated={result.isAiGenerated}
          isPlaying={isPlaying === result.word}
          onPlay={handlePlayWord}
        />

        {multiPos && (
          <div className="flex flex-wrap gap-1.5 mb-8">
            {result.meanings.map((m, i) => (
              <button
                key={m.partOfSpeech}
                onClick={() => setActivePos(i)}
                className={`px-3.5 py-1.5 text-sm rounded-lg font-medium transition-all capitalize
                  ${i === activePos
                    ? "bg-accent/15 text-accent"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
              >
                {m.partOfSpeech}
              </button>
            ))}
          </div>
        )}

        {mode === "pronunciation" ? (
          <>
            {renderPronunciation()}
            <div className="border-t border-border pt-8 mt-8">
              {renderMeanings()}
            </div>
          </>
        ) : (
          <>
            {renderMeanings()}
            <div className="border-t border-border pt-8 mt-8">
              {renderPronunciation()}
            </div>
          </>
        )}

        {confusable && (
          <div className="mt-6 p-4 rounded-xl bg-amber-500/5 border border-amber-500/15">
            <p className="text-sm text-amber-500 font-medium mb-1.5">
              {confusable.word1 === result.word.toLowerCase()
                ? confusable.word2
                : confusable.word1} vs {confusable.word1 === result.word.toLowerCase() ? confusable.word1 : confusable.word2}
            </p>
            <p className="text-sm text-amber-500/70">{confusable.note}</p>
          </div>
        )}

        {result.origin && (
          <details className="mt-6 group">
            <summary className="text-sm text-muted-foreground hover:text-foreground cursor-pointer list-none flex items-center gap-2 py-2">
              <ChevronRightIcon className="w-4 h-4 transition-transform group-open:rotate-90" />
              Word Origin
            </summary>
            <p className="mt-2 text-sm text-muted-foreground/70 pl-6 leading-relaxed">
              {result.origin}
            </p>
          </details>
        )}

        <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
          <div className="flex items-center gap-3">
            <Button
              variant={isSaved ? "secondary" : "outline"}
              size="sm"
              onClick={handleSave}
              disabled={isSaved}
              className="text-sm"
            >
              <Star className={`w-4 h-4 mr-1.5 ${isSaved ? "text-yellow-500 fill-yellow-500" : ""}`} />
              {isSaved ? "Saved" : "Save"}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowNoteInput(!showNoteInput)}
              className="text-sm"
            >
              <Pencil className="w-4 h-4 mr-1.5" />
              Note
            </Button>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground/50">
            <Clock className="w-3.5 h-3.5" />
            {new Date(result.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>

        <div className="flex items-center gap-3 mt-4">
          <span
            className={`text-xs px-2.5 py-0.5 rounded-full uppercase font-semibold tracking-wide
              ${difficulty === "beginner" ? "text-green-500 bg-green-500/10" : ""}
              ${difficulty === "intermediate" ? "text-yellow-500 bg-yellow-500/10" : ""}
              ${difficulty === "advanced" ? "text-orange-500 bg-orange-500/10" : ""}
              ${difficulty === "academic" ? "text-red-500 bg-red-500/10" : ""}`}
          >
            {difficulty}
          </span>
        </div>

        {showNoteInput && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-4"
          >
            <Textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Write a mnemonic or memory trick…"
              className="text-sm min-h-[80px] resize-none"
            />
            <div className="flex justify-end mt-3">
              <Button size="sm" variant="secondary" onClick={handleSaveNote} className="text-sm">
                Save Note
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}
