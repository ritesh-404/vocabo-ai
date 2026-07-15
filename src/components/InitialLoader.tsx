"use client"

import { useEffect } from "react"
import { useStore } from "@/lib/store"
import {
  loadHistory,
  loadVocabulary,
  getStreak,
  getLastActiveDate,
  setStreak as saveStreak,
  setLastActiveDate as saveLastActiveDate,
} from "@/lib/storage/db"

export default function InitialLoader() {
  const setHistory = useStore((s) => s.setHistory)
  const setSavedWords = useStore((s) => s.setSavedWords)
  const setStreak = useStore((s) => s.setStreak)
  const setLastActiveDate = useStore((s) => s.setLastActiveDate)

  useEffect(() => {
    async function load() {
      const [history, vocabulary, storedStreak, storedDate] = await Promise.all([
        loadHistory(),
        loadVocabulary(),
        getStreak(),
        getLastActiveDate(),
      ])
      setHistory(history)
      setSavedWords(vocabulary)
      setStreak(storedStreak)
      setLastActiveDate(storedDate)

      const today = new Date().toDateString()
      if (storedDate !== today) {
        const yesterday = new Date(Date.now() - 86400000).toDateString()
        const newStreak = storedDate === yesterday ? storedStreak + 1 : 1
        setStreak(newStreak)
        setLastActiveDate(today)
        await Promise.all([saveStreak(newStreak), saveLastActiveDate(today)])
      }
    }
    load()
  }, [setHistory, setSavedWords, setStreak, setLastActiveDate])

  return null
}
