export interface DictionaryResponse {
  word: string
  phonetic: string
  phonetics: { text: string; audio: string; sourceUrl?: string }[]
  origin?: string
  meanings: {
    partOfSpeech: string
    definitions: { definition: string; example?: string; synonyms: string[]; antonyms: string[] }[]
    synonyms: string[]
    antonyms: string[]
  }[]
}

export async function fetchDictionary(word: string): Promise<DictionaryResponse | null> {
  try {
    const res = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`
    )
    if (!res.ok) return null
    const data = await res.json()
    if (!data || !data[0]) return null
    return data[0] as DictionaryResponse
  } catch {
    return null
  }
}
