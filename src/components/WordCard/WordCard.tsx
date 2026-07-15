"use client"

import { motion } from "framer-motion"
import { Star, Pencil, Clock, ChevronRight } from "lucide-react"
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

const difficultyConfig = {
  beginner:     { label: "Beginner",     classes: "text-emerald-500 bg-emerald-500/8 border-emerald-500/20" },
  intermediate: { label: "Intermediate", classes: "text-amber-500  bg-amber-500/8  border-amber-500/20"  },
  advanced:     { label: "Advanced",     classes: "text-orange-500 bg-orange-500/8 border-orange-500/20" },
  academic:     { label: "Academic",     classes: "text-rose-500   bg-rose-500/8   border-rose-500/20"   },
} as const

export default function WordCard({ result, onWordClick }: WordCardProps) {
  const mode        = useStore((s) => s.currentMode)
  const speechRate  = useStore((s) => s.speechRate)
  const isPlaying   = useStore((s) => s.isPlaying)
  const setIsPlaying  = useStore((s) => s.setIsPlaying)
  const savedWords    = useStore((s) => s.savedWords)
  const addSavedWord  = useStore((s) => s.addSavedWord)
  const updateSavedWord = useStore((s) => s.updateSavedWord)

  const [note, setNote]               = useState("")
  const [showNoteInput, setShowNoteInput] = useState(false)
  const [activePos, setActivePos]     = useState(0)

  const isSaved    = savedWords.some((w) => w.word === result.word)
  const difficulty = getDifficulty(result.word)
  const confusable = findConfusable(result.word)
  const pos        = result.meanings[0]?.partOfSpeech
  const multiPos   = result.meanings.length > 1
  const diffCfg    = difficultyConfig[difficulty as keyof typeof difficultyConfig]

  const handlePlayWord = () => {
    if (isPlaying === result.word) {
      stopSpeaking()
      setIsPlaying(null)
    } else {
      setIsPlaying(result.word)
      speakText(result.word, "en-US", speechRate, () => setIsPlaying(null))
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
        definitions={result.meanings[multiPos ? activePos : 0]?.definitions || []}
        onWordClick={onWordClick}
      />
      <HindiMeaningsSection meanings={result.hindiMeanings} />
      <ExampleSentences
        word={result.word}
        examples={result.meanings[multiPos ? activePos : 0]?.definitions || []}
      />
    </>
  )

  const renderPronunciation = () => (
    <>
      <PronunciationBreakdown word={result.word} phonetic={result.phonetic} />
      <RhymesRow rhymes={result.rhymes} nearRhymes={result.nearRhymes} onWordClick={onWordClick} />
    </>
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="max-w-2xl mx-auto"
    >
      {/* Main card */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">

        {/* Card header strip */}
        <div className="px-8 pt-8 pb-6 border-b border-border">
          <WordHeader
            word={result.word}
            phonetic={result.phonetic}
            partOfSpeech={multiPos ? undefined : pos}
            isAiGenerated={result.isAiGenerated}
            isPlaying={isPlaying === result.word}
            onPlay={handlePlayWord}
          />

          {/* Difficulty + multi-pos pills row */}
          <div className="flex items-center gap-2 flex-wrap mt-5">
            {diffCfg && (
              <span className={`text-[10px] font-semibold uppercase tracking-widest px-2.5 py-0.5
                rounded-full border ${diffCfg.classes}`}>
                {diffCfg.label}
              </span>
            )}

            {multiPos && result.meanings.map((m, i) => (
              <button
                key={m.partOfSpeech}
                onClick={() => setActivePos(i)}
                className={`px-3 py-0.5 text-xs rounded-full font-medium capitalize transition-all border
                  ${i === activePos
                    ? "bg-accent/10 text-accent border-accent/25"
                    : "text-muted-foreground border-border hover:text-foreground hover:border-border/80 hover:bg-muted/60"
                  }`}
              >
                {m.partOfSpeech}
              </button>
            ))}
          </div>
        </div>

        {/* Card body */}
        <div className="px-8 py-7 space-y-0">
          {mode === "pronunciation" ? (
            <>
              {renderPronunciation()}
              <div className="border-t border-border pt-7 mt-7">
                {renderMeanings()}
              </div>
            </>
          ) : (
            <>
              {renderMeanings()}
              <div className="border-t border-border pt-7 mt-7">
                {renderPronunciation()}
              </div>
            </>
          )}

          {/* Confusable warning */}
          {confusable && (
            <div className="mt-6 p-4 rounded-xl bg-amber-500/5 border border-amber-500/15">
              <p className="text-sm text-amber-500 font-semibold mb-1">
                {confusable.word1 === result.word.toLowerCase() ? confusable.word2 : confusable.word1}
                {" vs "}
                {confusable.word1 === result.word.toLowerCase() ? confusable.word1 : confusable.word2}
              </p>
              <p className="text-sm text-amber-500/70 leading-relaxed">{confusable.note}</p>
            </div>
          )}

          {/* Word origin */}
          {result.origin && (
            <details className="mt-6 group">
              <summary className="text-xs font-semibold uppercase tracking-widest text-muted-foreground
                hover:text-foreground cursor-pointer list-none flex items-center gap-2 py-2 select-none">
                <ChevronRight className="w-3.5 h-3.5 transition-transform group-open:rotate-90 shrink-0" />
                Word Origin
              </summary>
              <p className="mt-2 text-sm text-muted-foreground/70 pl-5 leading-relaxed">
                {result.origin}
              </p>
            </details>
          )}
        </div>

        {/* Card footer */}
        <div className="px-8 py-4 border-t border-border bg-muted/20 flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <Button
              variant={isSaved ? "secondary" : "outline"}
              size="sm"
              onClick={handleSave}
              disabled={isSaved}
              className={`text-xs h-8 gap-1.5 rounded-lg font-medium transition-all
                ${isSaved ? "text-amber-500" : ""}`}
            >
              <Star className={`w-3.5 h-3.5 ${isSaved ? "fill-amber-500 text-amber-500" : ""}`} />
              {isSaved ? "Saved" : "Save word"}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowNoteInput(!showNoteInput)}
              className="text-xs h-8 gap-1.5 rounded-lg font-medium text-muted-foreground hover:text-foreground"
            >
              <Pencil className="w-3.5 h-3.5" />
              Note
            </Button>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-muted-foreground/40">
            <Clock className="w-3 h-3" />
            <span>{new Date(result.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
          </div>
        </div>
      </div>

      {/* Note input — below card */}
      {showNoteInput && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-3 bg-card border border-border rounded-2xl p-5 overflow-hidden"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
            Add a note or mnemonic
          </p>
          <Textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Write a memory trick, usage example, or personal note…"
            className="text-sm min-h-[80px] resize-none bg-muted/40 border-border rounded-xl"
          />
          <div className="flex justify-end mt-3">
            <Button size="sm" variant="secondary" onClick={handleSaveNote}
              className="text-xs h-8 rounded-lg font-medium">
              Save Note
            </Button>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}
