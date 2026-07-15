export interface WordOfDayEntry {
  word: string
  definition: string
  example: string
}

const words: WordOfDayEntry[] = [
  { word: "Serendipity", definition: "The occurrence of events by chance in a happy or beneficial way.", example: "Finding that book was pure serendipity." },
  { word: "Ephemeral", definition: "Lasting for a very short time.", example: "The ephemeral beauty of cherry blossoms." },
  { word: "Resilient", definition: "Able to recover quickly from difficulties.", example: "The community was resilient after the storm." },
  { word: "Eloquent", definition: "Fluent or persuasive in speaking or writing.", example: "Her eloquent speech moved the audience." },
  { word: "Ambiguous", definition: "Open to more than one interpretation.", example: "The results were ambiguous." },
  { word: "Benevolent", definition: "Well-meaning and kindly.", example: "A benevolent smile." },
  { word: "Candid", definition: "Truthful and straightforward.", example: "His candid opinion surprised everyone." },
  { word: "Diligent", definition: "Showing careful and persistent effort.", example: "A diligent student." },
  { word: "Empathy", definition: "The ability to understand others' feelings.", example: "She showed great empathy." },
  { word: "Frugal", definition: "Sparing with money or resources.", example: "A frugal lifestyle." },
  { word: "Gratitude", definition: "The quality of being thankful.", example: "He expressed his gratitude." },
  { word: "Hypothetical", definition: "Based on assumed conditions.", example: "A hypothetical scenario." },
  { word: "Innovate", definition: "Introduce something new.", example: "Companies must innovate to survive." },
  { word: "Juxtapose", definition: "Place close together for contrast.", example: "Juxtapose light and dark." },
  { word: "Keen", definition: "Eager or enthusiastic.", example: "A keen interest in art." },
  { word: "Lucid", definition: "Easy to understand; clear.", example: "A lucid explanation." },
  { word: "Meticulous", definition: "Showing great attention to detail.", example: "Meticulous craftsmanship." },
  { word: "Nostalgia", definition: "A sentimental longing for the past.", example: "Filled with nostalgia." },
  { word: "Obscure", definition: "Not well known; difficult to understand.", example: "An obscure reference." },
  { word: "Pragmatic", definition: "Dealing with things practically.", example: "A pragmatic approach." },
  { word: "Quintessential", definition: "Representing the most perfect example.", example: "The quintessential English garden." },
  { word: "Reverberate", definition: "To echo or resound.", example: "The sound reverberated." },
  { word: "Succinct", definition: "Briefly and clearly expressed.", example: "A succinct summary." },
  { word: "Tenacious", definition: "Tending to keep a firm hold.", example: "A tenacious grip." },
  { word: "Ubiquitous", definition: "Found everywhere.", example: "Smartphones are ubiquitous." },
  { word: "Versatile", definition: "Able to adapt to many functions.", example: "A versatile actor." },
  { word: "Whimsical", definition: "Playfully quaint or fanciful.", example: "A whimsical tale." },
  { word: "Yearning", definition: "A strong desire or longing.", example: "A yearning for adventure." },
  { word: "Zealous", definition: "Showing great energy or enthusiasm.", example: "A zealous supporter." },
  { word: "Perseverance", definition: "Continued effort despite difficulties.", example: "Perseverance leads to success." },
]

export function getWordOfDay(): WordOfDayEntry {
  const today = new Date()
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
  )
  return words[dayOfYear % words.length]
}
