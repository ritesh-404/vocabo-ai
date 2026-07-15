"use client"

import { fetchDictionary } from "@/lib/api/dictionary"
import { fetchSynonyms, fetchAntonyms, fetchRhymes, fetchNearRhymes } from "@/lib/api/datamuse"
import { fetchHindiMeanings } from "@/lib/api/translate"
import { ipaToPlainEnglish, getSyllableBreakdown } from "@/lib/phonetics/ipaToPlainEnglish"
import { cacheApiResponse, getCachedApiResponse } from "@/lib/storage/db"
import type { WordResult } from "@/lib/store"

export async function lookupWord(
  word: string,
  mode: "meaning" | "pronunciation"
): Promise<WordResult | null> {
  const lower = word.toLowerCase().trim()
  if (!lower) return null

  const cached = await getCachedApiResponse(lower)
  if (cached) return cached

  const dictResult = await fetchDictionary(lower)

  if (!dictResult) return null

  const [synonyms, antonyms, rhymes, nearRhymes, hindiMeanings] = await Promise.all([
    dictResult.meanings[0]?.synonyms?.length
      ? Promise.resolve(dictResult.meanings[0].synonyms)
      : fetchSynonyms(lower),
    dictResult.meanings[0]?.antonyms?.length
      ? Promise.resolve(dictResult.meanings[0].antonyms)
      : fetchAntonyms(lower),
    fetchRhymes(lower),
    fetchNearRhymes(lower),
    fetchHindiMeanings(lower, dictResult.meanings[0]?.synonyms?.slice(0, 6) || await fetchSynonyms(lower)),
  ])

  const result: WordResult = {
    word: dictResult.word,
    phonetic: dictResult.phonetic,
    phonetics: dictResult.phonetics,
    origin: dictResult.origin,
    meanings: dictResult.meanings,
    synonyms: synonyms.slice(0, 10),
    antonyms: antonyms.slice(0, 10),
    rhymes: rhymes.slice(0, 6),
    nearRhymes: nearRhymes.slice(0, 6),
    hindiMeanings: hindiMeanings.slice(0, 5),
    timestamp: Date.now(),
    mode,
  }

  await cacheApiResponse(lower, result)
  return result
}
