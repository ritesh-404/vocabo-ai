"use client"

import { create } from "zustand"

export type LookupMode = "meaning" | "pronunciation"

export interface WordResult {
  word: string
  phonetic?: string
  phonetics?: { text: string; audio: string }[]
  origin?: string
  meanings: {
    partOfSpeech: string
    definitions: { definition: string; example?: string }[]
    synonyms: string[]
    antonyms: string[]
  }[]
  synonyms: string[]
  antonyms: string[]
  rhymes: string[]
  nearRhymes: string[]
  hindiMeanings: string[]
  timestamp: number
  mode: LookupMode
  isAiGenerated?: boolean
}

export interface HistoryEntry {
  id: string
  word: string
  mode: LookupMode
  timestamp: number
  result?: WordResult
}

export interface SavedWord {
  word: string
  note: string
  timestamp: number
  result: WordResult
  difficulty: "beginner" | "intermediate" | "advanced" | "academic"
  reviewLevel: number
  nextReviewDate: number
}

interface AppState {
  currentResult: WordResult | null
  currentMode: LookupMode
  isLoading: boolean
  error: string | null
  sidebarOpen: boolean
  sidebarTab: "history" | "vocabulary"
  history: HistoryEntry[]
  savedWords: SavedWord[]
  streak: number
  lastActiveDate: string
  speechRate: number
  isPlaying: string | null

  setCurrentResult: (result: WordResult | null) => void
  setCurrentMode: (mode: LookupMode) => void
  setIsLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  setSidebarOpen: (open: boolean) => void
  setSidebarTab: (tab: "history" | "vocabulary") => void
  setHistory: (history: HistoryEntry[]) => void
  addHistoryEntry: (entry: HistoryEntry) => void
  removeHistoryEntry: (id: string) => void
  clearHistory: () => void
  setSavedWords: (words: SavedWord[]) => void
  addSavedWord: (word: SavedWord) => void
  removeSavedWord: (word: string) => void
  updateSavedWord: (word: string, updates: Partial<SavedWord>) => void
  setStreak: (streak: number) => void
  setLastActiveDate: (date: string) => void
  setSpeechRate: (rate: number) => void
  setIsPlaying: (id: string | null) => void
}

export const useStore = create<AppState>((set) => ({
  currentResult: null,
  currentMode: "meaning",
  isLoading: false,
  error: null,
  sidebarOpen: false,
  sidebarTab: "history",
  history: [],
  savedWords: [],
  streak: 0,
  lastActiveDate: "",
  speechRate: 1,
  isPlaying: null,

  setCurrentResult: (result) => set({ currentResult: result, error: null }),
  setCurrentMode: (mode) => set({ currentMode: mode }),
  setIsLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  setSidebarTab: (sidebarTab) => set({ sidebarTab }),
  setHistory: (history) => set({ history }),
  addHistoryEntry: (entry) =>
    set((state) => ({ history: [entry, ...state.history] })),
  removeHistoryEntry: (id) =>
    set((state) => ({ history: state.history.filter((e) => e.id !== id) })),
  clearHistory: () => set({ history: [] }),
  setSavedWords: (savedWords) => set({ savedWords }),
  addSavedWord: (word) =>
    set((state) => ({ savedWords: [word, ...state.savedWords] })),
  removeSavedWord: (word) =>
    set((state) => ({
      savedWords: state.savedWords.filter((w) => w.word !== word),
    })),
  updateSavedWord: (word, updates) =>
    set((state) => ({
      savedWords: state.savedWords.map((w) =>
        w.word === word ? { ...w, ...updates } : w
      ),
    })),
  setStreak: (streak) => set({ streak }),
  setLastActiveDate: (lastActiveDate) => set({ lastActiveDate }),
  setSpeechRate: (speechRate) => set({ speechRate }),
  setIsPlaying: (isPlaying) => set({ isPlaying }),
}))
