"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, Flame, Sun, Moon, BookOpen, Mic, Zap } from "lucide-react"
import SearchInput from "@/components/InputBar/SearchInput"
import WordCard from "@/components/WordCard/WordCard"
import HistoryList from "@/components/Sidebar/HistoryList"
import MyVocabulary from "@/components/Sidebar/MyVocabulary"
import CommandPalette from "@/components/Sidebar/CommandPalette"
import FlashcardDeck from "@/components/Flashcards/FlashcardDeck"
import QuizMode from "@/components/Flashcards/QuizMode"
import { useStore } from "@/lib/store"
import { getWordOfDay, type WordOfDayEntry } from "@/data/wordOfDay"
import { lookupWord } from "@/lib/lookup"
import { Skeleton } from "@/components/ui/skeleton"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useTheme } from "next-themes"

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"

export default function Home() {
  const currentResult = useStore((s) => s.currentResult)
  const isLoading = useStore((s) => s.isLoading)
  const error = useStore((s) => s.error)
  const setCurrentResult = useStore((s) => s.setCurrentResult)
  const setCurrentMode = useStore((s) => s.setCurrentMode)
  const currentMode = useStore((s) => s.currentMode)
  const streak = useStore((s) => s.streak)
  const speechRate = useStore((s) => s.speechRate)
  const setSpeechRate = useStore((s) => s.setSpeechRate)

  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarTab, setSidebarTab] = useState<"history" | "vocabulary">("history")
  const [mainTab, setMainTab] = useState<"lookup" | "flashcards" | "quiz">("lookup")
  const [wordOfDay, setWordOfDay] = useState<WordOfDayEntry | null>(null)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    setWordOfDay(getWordOfDay())
  }, [])

  const handleWordClick = async (word: string) => {
    setSidebarOpen(false)
    setCurrentMode("meaning")
    setCurrentResult(null)

    const result = await lookupWord(word, "meaning")
    if (result) setCurrentResult(result)
  }

  return (
    <div className="flex h-dvh bg-background">
      <CommandPalette onWordSelect={handleWordClick} />

      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <button
          onClick={() => setSidebarOpen(true)}
          className="fixed top-4 left-4 z-40 flex items-center justify-center w-10 h-10
            rounded-xl bg-card border border-border hover:bg-accent/10
            transition-colors text-muted-foreground hover:text-foreground"
          aria-label="Open sidebar"
        >
          <Menu className="w-4 h-4" />
        </button>
        <SheetContent side="left" className="w-80 p-0 bg-card border-r border-border">
          <SheetHeader className="px-5 py-4 border-b border-border">
            <SheetTitle className="flex items-center gap-2.5 text-base">
              <BookOpen className="w-5 h-5 text-accent" />
              WordForge
            </SheetTitle>
          </SheetHeader>
          <div className="flex border-b border-border">
            <button
              onClick={() => setSidebarTab("history")}
              className={`flex-1 px-4 py-3 text-sm font-medium transition-colors
                ${sidebarTab === "history"
                  ? "text-foreground border-b-2 border-accent"
                  : "text-muted-foreground hover:text-foreground"
                }`}
            >
              History
            </button>
            <button
              onClick={() => setSidebarTab("vocabulary")}
              className={`flex-1 px-4 py-3 text-sm font-medium transition-colors
                ${sidebarTab === "vocabulary"
                  ? "text-foreground border-b-2 border-accent"
                  : "text-muted-foreground hover:text-foreground"
                }`}
            >
              My Vocabulary
            </button>
          </div>
          {sidebarTab === "history" ? (
            <HistoryList onWordSelect={handleWordClick} />
          ) : (
            <MyVocabulary onWordSelect={handleWordClick} />
          )}
        </SheetContent>
      </Sheet>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex items-center justify-end gap-4 px-6 py-3.5 border-b border-border">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="text-xs">Speed:</span>
            <div className="flex gap-1.5">
              {[
                { label: "Slow", value: 0.5 },
                { label: "Normal", value: 1 },
              ].map(({ label, value }) => (
                <button
                  key={label}
                  onClick={() => setSpeechRate(value)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors
                    ${speechRate === value
                      ? "bg-accent/15 text-accent"
                      : "hover:text-foreground hover:bg-muted"
                    }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {streak > 0 && (
            <div className="flex items-center gap-1.5 text-sm text-orange-500">
              <Flame className="w-4 h-4" />
              <span className="font-semibold">{streak}</span>
            </div>
          )}

          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="flex items-center justify-center w-8 h-8 rounded-xl
                hover:bg-muted transition-colors text-muted-foreground"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          )}
        </header>

        <main className="flex-1 flex flex-col min-h-0">
          <Tabs value={mainTab} onValueChange={(v) => setMainTab(v as typeof mainTab)} className="flex-1 flex flex-col min-h-0">
            <div className="flex items-center gap-1 px-6 pt-3.5 pb-0 border-b border-border">
              <TabsList className="bg-transparent h-auto gap-1.5">
                <TabsTrigger
                  value="lookup"
                  className="text-sm data-[state=active]:bg-accent/10 data-[state=active]:text-accent px-4 py-2 rounded-lg"
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Lookup
                </TabsTrigger>
                <TabsTrigger
                  value="flashcards"
                  className="text-sm data-[state=active]:bg-accent/10 data-[state=active]:text-accent px-4 py-2 rounded-lg"
                >
                  <BookOpen className="w-4 h-4 mr-2" />
                  Flashcards
                </TabsTrigger>
                <TabsTrigger
                  value="quiz"
                  className="text-sm data-[state=active]:bg-accent/10 data-[state=active]:text-accent px-4 py-2 rounded-lg"
                >
                  <Mic className="w-4 h-4 mr-2" />
                  Quiz
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="lookup" className="flex-1 flex flex-col min-h-0 mt-0 data-[state=active]:flex-1">
              <div className="flex-1 overflow-y-auto px-6 py-8">
                <div className="max-w-2xl mx-auto space-y-8">
                  {error && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-16"
                    >
                      <p className="text-base text-muted-foreground/70">{error}</p>
                    </motion.div>
                  )}

                  {isLoading && (
                    <div className="max-w-2xl mx-auto space-y-6">
                      <div className="flex items-center gap-4">
                        <Skeleton className="h-12 w-56" />
                        <Skeleton className="h-12 w-12 rounded-full" />
                        <Skeleton className="h-7 w-20 rounded-full" />
                      </div>
                      <Skeleton className="h-5 w-full" />
                      <Skeleton className="h-5 w-3/4" />
                      <Skeleton className="h-5 w-1/2" />
                      <div className="flex gap-3">
                        <Skeleton className="h-9 w-24 rounded-full" />
                        <Skeleton className="h-9 w-28 rounded-full" />
                        <Skeleton className="h-9 w-20 rounded-full" />
                      </div>
                    </div>
                  )}

                  <AnimatePresence mode="wait">
                    {currentResult && !isLoading && (
                      <WordCard
                        key={currentResult.word + currentResult.timestamp}
                        result={currentResult}
                        onWordClick={handleWordClick}
                      />
                    )}
                  </AnimatePresence>

                  {!currentResult && !isLoading && !error && wordOfDay && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center pt-20 pb-16"
                    >
                      <div className="max-w-lg mx-auto">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-5">
                          Word of the Day
                        </p>
                        <h2
                          className="text-6xl font-bold text-foreground mb-5 cursor-pointer hover:text-accent transition-colors"
                          onClick={() => handleWordClick(wordOfDay.word)}
                        >
                          {wordOfDay.word}
                        </h2>
                        <p className="text-base text-muted-foreground/80 leading-relaxed mb-4">
                          {wordOfDay.definition}
                        </p>
                        <p className="text-sm text-muted-foreground/50 italic">
                          &ldquo;{wordOfDay.example}&rdquo;
                        </p>
                        <div className="mt-12 flex items-center justify-center gap-3 text-sm text-muted-foreground/40">
                          <kbd className="px-2 py-1 rounded-md border border-border text-xs font-mono bg-muted">/</kbd>
                          <span>to search</span>
                          <kbd className="px-2 py-1 rounded-md border border-border text-xs font-mono bg-muted">⌘K</kbd>
                          <span>for commands</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              <div className="border-t border-border px-6 py-5 bg-background/90 backdrop-blur-sm">
                <div className="max-w-2xl mx-auto">
                  <SearchInput />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="flashcards" className="flex-1 overflow-y-auto px-6 data-[state=active]:flex-1">
              <div className="max-w-lg mx-auto py-10">
                <h2 className="text-xl font-semibold text-foreground mb-6 text-center">
                  Flashcards Review
                </h2>
                <FlashcardDeck />
              </div>
            </TabsContent>

            <TabsContent value="quiz" className="flex-1 overflow-y-auto px-6 data-[state=active]:flex-1">
              <div className="max-w-lg mx-auto py-10">
                <QuizMode />
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
