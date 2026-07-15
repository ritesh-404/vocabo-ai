"use client"

import { Volume2, Languages } from "lucide-react"
import { speakText } from "@/lib/speech/tts"
import { useStore } from "@/lib/store"
import { useState } from "react"

interface HindiMeaningsSectionProps {
  meanings: string[]
}

export default function HindiMeaningsSection({ meanings }: HindiMeaningsSectionProps) {
  const speechRate = useStore((s) => s.speechRate)
  const [playingHindi, setPlayingHindi] = useState<string | null>(null)

  if (!meanings.length) return null

  const handlePlay = (m: string) => {
    if (playingHindi === m) {
      setPlayingHindi(null)
      window.speechSynthesis.cancel()
    } else {
      setPlayingHindi(m)
      speakText(m, "hi-IN", speechRate, () => setPlayingHindi(null))
    }
  }

  return (
    <div className="mb-8">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
        <Languages className="w-4 h-4" />
        हिंदी अर्थ
      </h3>
      <div className="flex flex-wrap gap-2.5">
        {meanings.map((m) => (
          <div key={m} className="flex items-center gap-1">
            <span
              className="px-3.5 py-1.5 text-sm rounded-full bg-indigo-500/10 text-indigo-400 font-medium"
              style={{ fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }}
            >
              {m}
            </span>
            <button
              onClick={() => handlePlay(m)}
              className="flex items-center justify-center w-7 h-7 rounded-full
                hover:bg-indigo-500/20 transition-colors text-indigo-400/70"
              aria-label={`Pronounce ${m} in Hindi`}
            >
              <Volume2 className={`w-3.5 h-3.5 ${playingHindi === m ? "animate-pulse" : ""}`} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
