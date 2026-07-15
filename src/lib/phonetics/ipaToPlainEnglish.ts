const ipaMap: Record<string, string> = {
  "ˈ": "",
  "ˌ": "",
  "ː": "",
  "ə": "uh",
  "ʌ": "uh",
  "ɑ": "ah",
  "æ": "a",
  "ɛ": "eh",
  "ɪ": "ih",
  "i": "ee",
  "iː": "ee",
  "u": "oo",
  "uː": "oo",
  "ʊ": "uh",
  "ɔ": "aw",
  "oʊ": "oh",
  "aɪ": "eye",
  "aʊ": "ow",
  "ɔɪ": "oy",
  "eɪ": "ay",
  "ʃ": "sh",
  "ʒ": "zh",
  "θ": "th",
  "ð": "th",
  "ŋ": "ng",
  "dʒ": "j",
  "tʃ": "ch",
  "ɡ": "g",
  "ʔ": "",
  "ɹ": "r",
  "ɾ": "d",
  "ɫ": "l",
  "ɜ": "ur",
  "ɝ": "ur",
  "ər": "er",
  "ɑr": "ahr",
  "ɔr": "awr",
  "ɪr": "eer",
  "ɛr": "air",
  "ʊr": "oor",
  "j": "y",
  "w": "w",
  "h": "h",
  "b": "b",
  "d": "d",
  "f": "f",
  "k": "k",
  "l": "l",
  "m": "m",
  "n": "n",
  "p": "p",
  "s": "s",
  "t": "t",
  "v": "v",
  "z": "z",
  "r": "r",
  "x": "kh",
}

const longVowelMap: Record<string, string> = {
  "iː": "ee",
  "uː": "oo",
  "ɑː": "ah",
  "ɔː": "aw",
  "ɜː": "ur",
  "eə": "air",
  "ɪə": "eer",
  "ʊə": "oor",
  "oʊ": "oh",
  "aɪ": "eye",
  "aʊ": "ow",
  "ɔɪ": "oy",
  "eɪ": "ay",
}

export function ipaToPlainEnglish(ipa: string): string {
  let result = ipa.replace(/[\/\[\]]/g, "").trim()

  for (const [symbol, plain] of Object.entries(longVowelMap)) {
    result = result.replace(new RegExp(symbol.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"), plain)
  }

  for (const [symbol, plain] of Object.entries(ipaMap)) {
    result = result.replace(new RegExp(symbol.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"), plain)
  }

  result = result.replace(/\s+/g, " ").trim()
  return result
}

export interface SyllableInfo {
  syllables: string[]
  stressedIndex: number
}

export function getSyllableBreakdown(ipa: string, word: string): SyllableInfo {
  const clean = ipa.replace(/[\/\[\]]/g, "").trim()
  const hasStress = clean.includes("ˈ")

  const segments: string[] = []
  let current = ""
  let stressCount = 0
  let stressedIndex = 0

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i]
    if (ch === "ˈ") {
      if (current.trim()) {
        segments.push(current.trim())
      }
      stressCount = segments.length
      current = ""
      continue
    }
    if (ch === "ˌ") {
      if (current.trim()) segments.push(current.trim())
      current = ""
      continue
    }
    if (ch === " " || ch === ".") {
      if (current.trim()) segments.push(current.trim())
      current = ""
      continue
    }
    current += ch
  }
  if (current.trim()) segments.push(current.trim())

  if (hasStress && stressCount < segments.length) {
    stressedIndex = stressCount
  }

  if (segments.length === 0) {
    const plain = ipaToPlainEnglish(clean)
    return { syllables: [plain], stressedIndex: 0 }
  }

  const plainSegments = segments.map((s) => ipaToPlainEnglish(s))
  return { syllables: plainSegments, stressedIndex }
}

export function getSoundsLike(word: string, syllables: string[]): string {
  if (syllables.length <= 1) return word.toLowerCase()
  return syllables.join("-")
}
