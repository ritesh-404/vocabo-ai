export interface DatamuseResult {
  word: string
  score: number
}

export async function fetchSynonyms(word: string): Promise<string[]> {
  try {
    const res = await fetch(`https://api.datamuse.com/words?rel_syn=${encodeURIComponent(word)}&max=10`)
    const data: DatamuseResult[] = await res.json()
    return data.map((d) => d.word)
  } catch {
    return []
  }
}

export async function fetchAntonyms(word: string): Promise<string[]> {
  try {
    const res = await fetch(`https://api.datamuse.com/words?rel_ant=${encodeURIComponent(word)}&max=10`)
    const data: DatamuseResult[] = await res.json()
    return data.map((d) => d.word)
  } catch {
    return []
  }
}

export async function fetchRhymes(word: string): Promise<string[]> {
  try {
    const res = await fetch(`https://api.datamuse.com/words?rel_rhy=${encodeURIComponent(word)}&max=8`)
    const data: DatamuseResult[] = await res.json()
    return data.map((d) => d.word)
  } catch {
    return []
  }
}

export async function fetchNearRhymes(word: string): Promise<string[]> {
  try {
    const res = await fetch(`https://api.datamuse.com/words?rel_nry=${encodeURIComponent(word)}&max=8`)
    const data: DatamuseResult[] = await res.json()
    return data.map((d) => d.word)
  } catch {
    return []
  }
}

export async function fetchSuggestions(word: string): Promise<string[]> {
  try {
    const res = await fetch(`https://api.datamuse.com/sug?s=${encodeURIComponent(word)}&max=5`)
    const data: DatamuseResult[] = await res.json()
    return data.map((d) => d.word)
  } catch {
    return []
  }
}
