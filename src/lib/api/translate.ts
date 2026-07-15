const translationCache = new Map<string, string>()

async function translateWord(word: string, langPair: string): Promise<string> {
  const cacheKey = `${word}|${langPair}`
  if (translationCache.has(cacheKey)) return translationCache.get(cacheKey)!

  try {
    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(word)}&langpair=${langPair}`
    )
    const data = await res.json()
    const translation: string = data?.responseData?.translatedText || word
    translationCache.set(cacheKey, translation)
    return translation
  } catch {
    return word
  }
}

export async function fetchHindiMeanings(word: string, synonyms: string[]): Promise<string[]> {
  const meanings: string[] = []

  const primary = await translateWord(word, "en|hi")
  if (primary !== word) meanings.push(primary)

  const synonymTranslations = await Promise.all(
    synonyms.slice(0, 6).map((syn) => translateWord(syn, "en|hi"))
  )
  for (const t of synonymTranslations) {
    if (t !== word && t !== primary && !meanings.includes(t) && meanings.length < 5) {
      meanings.push(t)
    }
  }

  if (meanings.length === 0) {
    const fallback = await translateWord(word, "en|hi")
    if (fallback !== word) meanings.push(fallback)
  }

  return meanings.slice(0, 5)
}
