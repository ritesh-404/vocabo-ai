"use client"

import { Volume2, MessageSquare } from "lucide-react"
import { speakText } from "@/lib/speech/tts"
import { useStore } from "@/lib/store"
import { useState } from "react"

interface ExampleSentencesProps {
  word: string
  examples: { definition: string; example?: string }[]
}

export default function ExampleSentences({ word, examples }: ExampleSentencesProps) {
  const speechRate = useStore((s) => s.speechRate)
  const [playingSentence, setPlayingSentence] = useState<number | null>(null)

  const sentences = examples
    .filter((e) => e.example)
    .slice(0, 5)
    .map((e) => e.example!)

  if (!sentences.length) {
    return (
      <div className="mb-8">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
          <MessageSquare className="w-4 h-4" />
          Used in a Sentence
        </h3>
        <p className="text-sm text-muted-foreground/60 italic">
          No example sentences available.
        </p>
      </div>
    )
  }

  return (
    <div className="mb-8">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
        <MessageSquare className="w-4 h-4" />
        Used in a Sentence
      </h3>
      <ul className="space-y-4">
        {sentences.map((sentence, i) => {
          const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
          const highlighted = sentence.replace(
            new RegExp(`(${escaped})`, "gi"),
            "<strong class='text-accent font-semibold'>$1</strong>"
          )
          return (
            <li key={i} className="flex items-start gap-3">
              <button
                onClick={() => {
                  if (playingSentence === i) {
                    setPlayingSentence(null)
                    window.speechSynthesis.cancel()
                  } else {
                    setPlayingSentence(i)
                    speakText(sentence, "en-US", speechRate, () =>
                      setPlayingSentence(null)
                    )
                  }
                }}
                className="flex-shrink-0 flex items-center justify-center w-8 h-8 mt-0.5
                  rounded-full bg-muted hover:bg-accent/20 transition-colors
                  text-muted-foreground hover:text-accent"
                aria-label={
                  playingSentence === i
                    ? "Stop playing sentence"
                    : `Play sentence: ${sentence}`
                }
              >
                <Volume2
                  className={`w-4 h-4 ${playingSentence === i ? "animate-pulse text-accent" : ""}`}
                />
              </button>
              <p
                className="text-base text-foreground/80 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: highlighted }}
              />
            </li>
          )
        })}
      </ul>
    </div>
  )
}
