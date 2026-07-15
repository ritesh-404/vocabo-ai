import { openDB, type IDBPDatabase } from "idb"
import type { HistoryEntry, SavedWord, WordResult } from "@/lib/store"

const DB_NAME = "wordforge"
const DB_VERSION = 1

let dbPromise: Promise<IDBPDatabase> | null = null

function getDb(): Promise<IDBPDatabase> {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains("history")) {
          db.createObjectStore("history", { keyPath: "id" })
        }
        if (!db.objectStoreNames.contains("vocabulary")) {
          db.createObjectStore("vocabulary", { keyPath: "word" })
        }
        if (!db.objectStoreNames.contains("cache")) {
          db.createObjectStore("cache", { keyPath: "word" })
        }
        if (!db.objectStoreNames.contains("meta")) {
          db.createObjectStore("meta", { keyPath: "key" })
        }
      },
    })
  }
  return dbPromise
}

export async function loadHistory(): Promise<HistoryEntry[]> {
  const db = await getDb()
  const entries = await db.getAll("history")
  return entries.sort((a, b) => b.timestamp - a.timestamp)
}

export async function saveHistoryEntry(entry: HistoryEntry): Promise<void> {
  const db = await getDb()
  await db.put("history", entry)
}

export async function deleteHistoryEntry(id: string): Promise<void> {
  const db = await getDb()
  await db.delete("history", id)
}

export async function clearAllHistory(): Promise<void> {
  const db = await getDb()
  await db.clear("history")
}

export async function loadVocabulary(): Promise<SavedWord[]> {
  const db = await getDb()
  const entries = await db.getAll("vocabulary")
  return entries.sort((a, b) => b.timestamp - a.timestamp)
}

export async function saveVocabularyWord(word: SavedWord): Promise<void> {
  const db = await getDb()
  await db.put("vocabulary", word)
}

export async function deleteVocabularyWord(word: string): Promise<void> {
  const db = await getDb()
  await db.delete("vocabulary", word)
}

export async function updateVocabularyWord(word: string, updates: Partial<SavedWord>): Promise<void> {
  const db = await getDb()
  const entry = await db.get("vocabulary", word)
  if (entry) {
    await db.put("vocabulary", { ...entry, ...updates })
  }
}

export async function cacheApiResponse(word: string, data: WordResult): Promise<void> {
  const db = await getDb()
  await db.put("cache", { word, data, timestamp: Date.now() })
}

export async function getCachedApiResponse(word: string): Promise<WordResult | null> {
  const db = await getDb()
  const entry = await db.get("cache", word)
  if (!entry) return null
  const day = 24 * 60 * 60 * 1000
  if (Date.now() - entry.timestamp > day * 7) {
    await db.delete("cache", word)
    return null
  }
  return entry.data
}

export async function getStreak(): Promise<number> {
  const db = await getDb()
  const entry = await db.get("meta", "streak")
  return entry?.value ?? 0
}

export async function getLastActiveDate(): Promise<string> {
  const db = await getDb()
  const entry = await db.get("meta", "lastActiveDate")
  return entry?.value ?? ""
}

export async function setStreak(value: number): Promise<void> {
  const db = await getDb()
  await db.put("meta", { key: "streak", value })
}

export async function setLastActiveDate(value: string): Promise<void> {
  const db = await getDb()
  await db.put("meta", { key: "lastActiveDate", value })
}
