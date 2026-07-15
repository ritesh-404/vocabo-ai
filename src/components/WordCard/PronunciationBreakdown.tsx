"use client"

import { Mic, Volume2, Radio } from "lucide-react"
import { ipaToPlainEnglish, getSyllableBreakdown, getSoundsLike } from "@/lib/phonetics/ipaToPlainEnglish"
import { speakText } from "@/lib/speech/tts"
import { useStore } from "@/lib/store"
import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"

interface PronunciationBreakdownProps {
  word: string
  phonetic?: string
}

export default function PronunciationBreakdown({
  word,
  phonetic,
}: PronunciationBreakdownProps) {
  const speechRate = useStore((s) => s.speechRate)
  const [isRecording, setIsRecording] = useState(false)
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null)
  const mediaRecorder = useRef<MediaRecorder | null>(null)
  const chunks = useRef<Blob[]>([])

  const ipa = phonetic || ""
  const { syllables, stressedIndex } = getSyllableBreakdown(ipa, word)
  const plainPhonetic = ipa ? ipaToPlainEnglish(ipa) : ""
  const soundsLike = getSoundsLike(word, syllables)

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      mediaRecorder.current = new MediaRecorder(stream)
      chunks.current = []

      mediaRecorder.current.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.current.push(e.data)
      }

      mediaRecorder.current.onstop = () => {
        const blob = new Blob(chunks.current, { type: "audio/webm" })
        const url = URL.createObjectURL(blob)
        setRecordedUrl(url)
        stream.getTracks().forEach((t) => t.stop())
      }

      mediaRecorder.current.start()
      setIsRecording(true)
    } catch {
      console.error("Could not start recording")
    }
  }

  const stopRecording = () => {
    mediaRecorder.current?.stop()
    setIsRecording(false)
  }

  return (
    <div className="mb-8">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
        <Mic className="w-4 h-4" />
        How to Say It
      </h3>

      {syllables.length > 0 && (
        <div className="flex flex-wrap items-center gap-2.5 mb-5">
          {syllables.map((syl, i) => (
            <span
              key={i}
              className={`px-4 py-2 rounded-xl text-base font-mono tracking-wide
                ${i === stressedIndex
                  ? "bg-accent/20 text-accent font-bold text-lg underline underline-offset-4 decoration-2"
                  : "bg-muted text-muted-foreground"
                }`}
            >
              {syl}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center gap-3 mb-5 text-base">
        <span className="text-muted-foreground">Sounds like:</span>
        <span className="font-mono text-foreground/80 tracking-wider font-medium">{soundsLike}</span>
        {ipa && (
          <span className="font-mono text-sm text-muted-foreground/50">
            /{ipa}/
          </span>
        )}
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={() => speakText(word, "en-US", speechRate)}
          className="flex items-center gap-2 text-sm"
        >
          <Volume2 className="w-4 h-4" />
          Listen
        </Button>
        <Button
          variant={isRecording ? "destructive" : "outline"}
          size="sm"
          onClick={isRecording ? stopRecording : startRecording}
          className="flex items-center gap-2 text-sm"
        >
          <Radio className={`w-4 h-4 ${isRecording ? "animate-pulse" : ""}`} />
          {isRecording ? "Stop Recording" : "Record Yourself"}
        </Button>
      </div>

      {recordedUrl && (
        <div className="mt-4 flex items-center gap-3 p-3 bg-muted rounded-xl">
          <span className="text-sm text-muted-foreground">Your recording:</span>
          <audio controls src={recordedUrl} className="h-9 flex-1" />
        </div>
      )}
    </div>
  )
}
