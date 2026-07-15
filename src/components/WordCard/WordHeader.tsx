"use client"

import { Volume2, Volume1 } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface WordHeaderProps {
  word: string
  phonetic?: string
  partOfSpeech?: string
  isAiGenerated?: boolean
  isPlaying: boolean
  onPlay: () => void
}

export default function WordHeader({
  word,
  phonetic,
  partOfSpeech,
  isAiGenerated,
  isPlaying,
  onPlay,
}: WordHeaderProps) {
  return (
    <div className="flex flex-col gap-2 mb-8">
      <div className="flex items-center gap-4 flex-wrap">
        <h1 className="text-5xl font-bold tracking-tight text-foreground leading-tight">
          {word}
        </h1>
        <button
          onClick={onPlay}
          className="relative flex items-center justify-center w-12 h-12 rounded-full
            bg-accent/10 hover:bg-accent/20 transition-colors
            text-accent focus:outline-none focus:ring-2 focus:ring-accent/50 shrink-0"
          aria-label={isPlaying ? `Stop pronouncing ${word}` : `Pronounce ${word}`}
        >
          {isPlaying ? (
            <>
              <Volume1 className="w-6 h-6" />
              <span className="absolute inset-0 rounded-full animate-ping bg-accent/20" />
            </>
          ) : (
            <Volume2 className="w-6 h-6" />
          )}
        </button>
        <div className="flex items-center gap-2">
          {partOfSpeech && (
            <Badge variant="secondary" className="text-sm font-mono uppercase tracking-wider px-3 py-1">
              {partOfSpeech}
            </Badge>
          )}
          {isAiGenerated && (
            <Badge variant="outline" className="text-sm border-yellow-500/50 text-yellow-500 px-3 py-1">
              AI
            </Badge>
          )}
        </div>
      </div>
      {phonetic && (
        <p className="text-base font-mono text-muted-foreground/60 tracking-wide">/{phonetic}/</p>
      )}
    </div>
  )
}
