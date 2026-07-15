"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, Flame, Sun, Moon, BookOpen, Mic, Zap, Sparkles } from "lucide-react"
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
    <div className="flex h-dvh bg-background font-sans">
      <CommandPalette onWordSelect={handleWordClick} />

      {/* ── Sidebar Sheet ── */}
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent side="left" className="w-[300px] p-0 bg-card border-r border-border flex flex-col">
          <SheetHeader className="px-5 pt-5 pb-4 border-b border-border shrink-0">
            <SheetTitle className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-accent/10 flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-accent" />
              </div>
              <span className="text-[15px] font-semibold tracking-tight text-foreground">VocabO</span>
            </SheetTitle>
          </SheetHeader>

          {/* Sidebar tab switcher */}
          <div className="flex border-b border-border shrink-0">
            {(["history", "vocabulary"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setSidebarTab(tab)}
                className={`flex-1 px-4 py-3 text-xs font-semibold uppercase tracking-widest transition-colors
                  ${sidebarTab === tab
                    ? "text-accent border-b-2 border-accent"
                    : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                {tab === "history" ? "History" : "My Words"}
              </button>
            ))}
          </div>

          <div className="flex-1 min-h-0 overflow-hidden">
            {sidebarTab === "history" ? (
              <HistoryList onWordSelect={handleWordClick} />
            ) : (
              <MyVocabulary onWordSelect={handleWordClick} />
            )}
          </div>
        </SheetContent>
      </Sheet>

      {/* ── Hamburger button ── */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="fixed top-4 left-4 z-40 flex items-center justify-center w-9 h-9
          rounded-xl bg-card border border-border hover:border-accent/30
          hover:bg-accent/5 transition-all text-muted-foreground hover:text-foreground
          shadow-sm"
        aria-label="Open sidebar"
      >
        <Menu className="w-4 h-4" />
      </button>

      {/* ── Main content ── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* ── Header ── */}
        <header className="flex items-center justify-between gap-4 px-6 py-3 border-b border-border bg-background/80 backdrop-blur-sm z-20 shrink-0">
          {/* Brand wordmark — centered in the header, offset for hamburger */}
          <div className="flex-1 flex justify-center pl-10">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-accent/10 flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-accent" />
              </div>
              <span className="text-sm font-semibold tracking-tight text-foreground">VocabO</span>
              <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-accent/10 text-accent uppercase tracking-wider">AI</span>
            </div>
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-1.5">
            {/* TTS speed */}
            <div className="flex items-center gap-1 bg-muted/60 rounded-lg p-1">
              {[
                { label: "0.5×", value: 0.5 },
                { label: "1×", value: 1 },
              ].map(({ label, value }) => (
                <button
                  key={label}
                  onClick={() => setSpeechRate(value)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all
                    ${speechRate === value
                      ? "bg-background shadow-sm text-accent border border-border"
                      : "text-muted-foreground hover:text-foreground"
                    }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Streak badge */}
            {streak > 0 && (
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-500/8 border border-orange-500/15">
                <Flame className="w-3.5 h-3.5 text-orange-500" />
                <span className="text-xs font-semibold text-orange-500">{streak}</span>
              </div>
            )}

            {/* Theme toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="flex items-center justify-center w-8 h-8 rounded-lg
                  hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            )}
          </div>
        </header>

        {/* ── Tabs layout ── */}
        <main className="flex-1 flex flex-col min-h-0">
          <Tabs
            value={mainTab}
            onValueChange={(v) => setMainTab(v as typeof mainTab)}
            className="flex-1 flex flex-col min-h-0"
          >
            {/* Tab bar */}
            <div className="flex items-center gap-0 px-6 pt-0 border-b border-border bg-background/60 backdrop-blur-sm shrink-0">
              <TabsList className="bg-transparent h-auto gap-0 p-0">
                {[
                  { value: "lookup", icon: Zap, label: "Lookup" },
                  { value: "flashcards", icon: BookOpen, label: "Flashcards" },
                  { value: "quiz", icon: Mic, label: "Quiz" },
                ].map(({ value, icon: Icon, label }) => (
                  <TabsTrigger
                    key={value}
                    value={value}
                    className="relative text-xs font-semibold uppercase tracking-widest text-muted-foreground
                      data-[state=active]:text-accent data-[state=active]:bg-transparent
                      px-5 py-3.5 rounded-none border-b-2 border-transparent
                      data-[state=active]:border-accent transition-all hover:text-foreground
                      flex items-center gap-2"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {/* ── Lookup tab ── */}
            <TabsContent value="lookup" className="flex-1 flex flex-col min-h-0 mt-0 data-[state=active]:flex-1">
              <div className="flex-1 overflow-y-auto">

                <AnimatePresence mode="wait">
                  {isLoading && (
                    <motion.div
                      key="skeleton"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="max-w-2xl mx-auto px-6 pt-10 space-y-6"
                    >
                      <div className="flex items-end gap-4">
                        <Skeleton className="h-14 w-64 rounded-xl" />
                        <Skeleton className="h-7 w-20 rounded-full" />
                      </div>
                      <Skeleton className="h-4 w-full rounded-lg" />
                      <Skeleton className="h-4 w-5/6 rounded-lg" />
                      <Skeleton className="h-4 w-3/4 rounded-lg" />
                      <div className="flex gap-2 pt-2">
                        <Skeleton className="h-8 w-24 rounded-full" />
                        <Skeleton className="h-8 w-28 rounded-full" />
                        <Skeleton className="h-8 w-20 rounded-full" />
                      </div>
                    </motion.div>
                  )}

                  {error && !isLoading && (
                    <motion.div
                      key="error"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center justify-center h-64 px-6"
                    >
                      <p className="text-sm text-muted-foreground/60 text-center">{error}</p>
                    </motion.div>
                  )}

                  {currentResult && !isLoading && (
                    <motion.div
                      key={currentResult.word + currentResult.timestamp}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="px-6 pt-8 pb-4"
                    >
                      <WordCard
                        result={currentResult}
                        onWordClick={handleWordClick}
                      />
                    </motion.div>
                  )}

                  {/* ── Word of the Day hero ── */}
                  {!currentResult && !isLoading && !error && wordOfDay && (
                    <motion.div
                      key="hero"
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] px-6 py-16"
                    >
                      <div className="max-w-xl w-full text-center">

                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full
                          border border-accent/20 bg-accent/6 mb-8">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                          <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-accent">
                            Word of the Day
                          </span>
                        </div>

                        {/* Giant word */}
                        <button
                          onClick={() => handleWordClick(wordOfDay.word)}
                          className="block w-full group"
                          aria-label={`Look up ${wordOfDay.word}`}
                        >
                          <h1
                            className="text-[clamp(52px,10vw,96px)] font-bold text-foreground
                              leading-[0.95] tracking-tight mb-6 text-balance
                              group-hover:text-accent transition-colors duration-300"
                          >
                            {wordOfDay.word}
                          </h1>
                        </button>

                        {/* Divider */}
                        <div className="flex items-center gap-4 mb-6">
                          <div className="flex-1 h-px bg-border" />
                          <span className="text-[10px] uppercase tracking-widest text-muted-foreground/50 font-medium">
                            definition
                          </span>
                          <div className="flex-1 h-px bg-border" />
                        </div>

                        {/* Definition */}
                        <p className="text-base text-muted-foreground leading-relaxed mb-5 text-balance">
                          {wordOfDay.definition}
                        </p>

                        {/* Example */}
                        <p className="text-sm text-muted-foreground/50 italic leading-relaxed">
                          &ldquo;{wordOfDay.example}&rdquo;
                        </p>

                        {/* Keyboard shortcuts */}
                        <div className="mt-14 flex items-center justify-center gap-4 text-xs text-muted-foreground/30">
                          <div className="flex items-center gap-2">
                            <kbd className="px-2 py-0.5 rounded-md border border-border text-[10px] font-mono
                              bg-muted text-muted-foreground/60 tracking-wider">
                              /
                            </kbd>
                            <span>to search</span>
                          </div>
                          <span className="text-border">·</span>
                          <div className="flex items-center gap-2">
                            <kbd className="px-2 py-0.5 rounded-md border border-border text-[10px] font-mono
                              bg-muted text-muted-foreground/60 tracking-wider">
                              ⌘K
                            </kbd>
                            <span>for commands</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* ── Floating search bar ── */}
              <div className="shrink-0 border-t border-border bg-background/80 backdrop-blur-xl px-6 py-4">
                <div className="max-w-2xl mx-auto">
                  <SearchInput />
                </div>
              </div>
            </TabsContent>

            {/* ── Flashcards tab ── */}
            <TabsContent value="flashcards" className="flex-1 overflow-y-auto px-6 data-[state=active]:flex-1 mt-0">
              <div className="max-w-lg mx-auto py-10">
                <div className="mb-8">
                  <h2 className="text-xl font-bold text-foreground tracking-tight">Flashcards</h2>
                  <p className="text-sm text-muted-foreground mt-1">Review your saved vocabulary with spaced repetition.</p>
                </div>
                <FlashcardDeck />
              </div>
            </TabsContent>

            {/* ── Quiz tab ── */}
            <TabsContent value="quiz" className="flex-1 overflow-y-auto px-6 data-[state=active]:flex-1 mt-0">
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
