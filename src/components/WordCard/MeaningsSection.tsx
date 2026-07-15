"use client"

import { BookOpen } from "lucide-react"

interface MeaningsSectionProps {
  synonyms: string[]
  definitions: { definition: string; example?: string }[]
  onWordClick: (word: string) => void
}

export default function MeaningsSection({
  synonyms,
  definitions,
  onWordClick,
}: MeaningsSectionProps) {
  return (
    <div className="mb-8">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
        <BookOpen className="w-4 h-4" />
        Meanings & Synonyms
      </h3>
      {synonyms.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {synonyms.slice(0, 8).map((syn) => (
            <button
              key={syn}
              onClick={() => onWordClick(syn)}
              className="px-3.5 py-1.5 text-sm rounded-full bg-accent/10 text-accent
                hover:bg-accent/20 transition-colors cursor-pointer font-medium"
            >
              {syn}
            </button>
          ))}
        </div>
      )}
      {definitions.length > 0 && (
        <p className="text-base text-foreground/85 leading-relaxed">
          {definitions[0].definition}
        </p>
      )}
    </div>
  )
}
