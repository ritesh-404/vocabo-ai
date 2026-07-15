export interface ConfusablePair {
  word1: string
  word2: string
  note: string
}

const confusablePairs: ConfusablePair[] = [
  { word1: "affect", word2: "effect", note: "Affect is usually a verb (to influence). Effect is usually a noun (the result)." },
  { word1: "than", word2: "then", note: "Than is used for comparisons. Then refers to time." },
  { word1: "accept", word2: "except", note: "Accept means to receive. Except means excluding." },
  { word1: "their", word2: "there", note: "Their shows possession. There refers to a place." },
  { word1: "your", word2: "you're", note: "Your shows possession. You're means 'you are'." },
  { word1: "its", word2: "it's", note: "Its shows possession. It's means 'it is'." },
  { word1: "principal", word2: "principle", note: "Principal means main or leader. Principle means a rule." },
  { word1: "stationary", word2: "stationery", note: "Stationary means not moving. Stationery means writing supplies." },
  { word1: "compliment", word2: "complement", note: "Compliment means praise. Complement means to complete." },
  { word1: "ensure", word2: "insure", note: "Ensure means to guarantee. Insure means to protect financially." },
  { word1: "farther", word2: "further", note: "Farther refers to physical distance. Further refers to figurative degree." },
  { word1: "disinterested", word2: "uninterested", note: "Disinterested means impartial. Uninterested means bored." },
  { word1: "historic", word2: "historical", note: "Historic means significant. Historical means relating to the past." },
  { word1: "imply", word2: "infer", note: "The speaker implies. The listener infers." },
  { word1: "continual", word2: "continuous", note: "Continual means recurring. Continuous means unbroken." },
  { word1: "emigrate", word2: "immigrate", note: "Emigrate means to leave a country. Immigrate means to enter." },
  { word1: "marital", word2: "martial", note: "Marital relates to marriage. Martial relates to war." },
  { word1: "precede", word2: "proceed", note: "Precede means to come before. Proceed means to continue." },
  { word1: "breath", word2: "breathe", note: "Breath is a noun. Breathe is a verb." },
  { word1: "advice", word2: "advise", note: "Advice is a noun. Advise is a verb." },
  { word1: "desert", word2: "dessert", note: "Desert is arid land or to abandon. Dessert is a sweet course." },
  { word1: "loose", word2: "lose", note: "Loose means not tight. Lose means to misplace." },
  { word1: "quiet", word2: "quite", note: "Quiet means silent. Quite means very or completely." },
  { word1: "weather", word2: "whether", note: "Weather relates to climate. Whether introduces alternatives." },
  { word1: "who's", word2: "whose", note: "Who's means 'who is'. Whose shows possession." },
]

export function findConfusable(word: string): ConfusablePair | null {
  const lower = word.toLowerCase()
  return confusablePairs.find(
    (p) => p.word1 === lower || p.word2 === lower || lower.includes(p.word1) || lower.includes(p.word2)
  ) ?? null
}
