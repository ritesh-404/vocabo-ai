const beginnerWords = new Set([
  "the","be","to","of","and","a","in","that","have","i",
  "it","for","not","on","with","he","as","you","do","at",
  "this","but","his","by","from","they","we","say","her","she",
  "or","an","will","my","one","all","would","there","their","what",
  "so","up","out","if","about","who","get","which","go","me",
  "when","make","can","like","time","no","just","him","know","take",
  "people","into","year","your","good","some","could","them","see","other",
  "than","then","now","look","only","come","its","over","think","also",
  "back","after","use","two","how","our","work","first","well","way",
  "even","new","want","because","any","these","give","day","most","us",
])

const intermediateWords = new Set([
  "abandon","ability","able","abroad","absence","absolute","absorb","abstract","abuse","academic",
  "accelerate","accent","accept","access","accompany","accomplish","account","accurate","accuse","achieve",
  "acknowledge","acquire","adapt","adequate","adjust","administration","admire","admit","adopt","advance",
  "advantage","advertise","affair","affect","afford","afterward","agency","agenda","aggressive","agree",
  "agriculture","allegation","allocate","alter","alternative","amaze","ambassador","ambition","analysis","ancestor",
  "announce","annual","anxiety","apparent","appeal","appetite","application","appoint","appreciate","approach",
  "appropriate","approve","architecture","argue","arrange","arrest","article","artificial","aside","aspect",
  "assault","assemble","assess","assign","assist","associate","assume","assure","atmosphere","attach",
  "attempt","attend","attitude","attorney","attract","attribute","audience","authority","automatic","available",
  "average","avoid","award","aware","balance","barrier","behave","belief","belong","benefit",
])

const advancedWords = new Set([
  "aberration","abnegate","abscond","acumen","admonish","adversary","aesthetic","alacrity","amalgamate","ameliorate",
  "anachronism","anomaly","antipathy","apathetic","arbitrary","arduous","articulate","ascertain","aspersion","auspicious",
  "austere","avarice","banal","bellicose","beneficent","benevolent","bereft","besmirch","bifurcate","blandish",
  "bombastic","boorish","brazen","brevity","bucolic","burgeon","burnish","byzantine","cacophony","cajole",
  "calumny","capricious","catalyst","caustic","censure","chagrin","charlatan","circumspect","clandestine","coalesce",
  "cogent","commensurate","complacent","conciliatory","conducive","congenial","conjecture","consensus","conspicuous","consternation",
  "construe","contempt","contentious","contrite","conundrum","converge","copious","corroborate","credulous","culpable",
  "cursory","daunting","debacle","debilitate","decorous","deference","delineate","deluge","demagogue","demure",
])

export function getDifficulty(word: string): "beginner" | "intermediate" | "advanced" | "academic" {
  const lower = word.toLowerCase()
  if (beginnerWords.has(lower)) return "beginner"
  if (intermediateWords.has(lower)) return "intermediate"
  if (advancedWords.has(lower)) return "advanced"
  return "academic"
}
