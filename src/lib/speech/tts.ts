export function speakText(
  text: string,
  lang: string = "en-US",
  rate: number = 1,
  onEnd?: () => void
): SpeechSynthesisUtterance | null {
  if (typeof window === "undefined" || !window.speechSynthesis) return null

  window.speechSynthesis.cancel()

  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = lang
  utterance.rate = rate

  const voices = window.speechSynthesis.getVoices()
  const voice = voices.find((v) => v.lang.startsWith(lang.split("-")[0]))
  if (voice) utterance.voice = voice

  if (onEnd) {
    utterance.onend = onEnd
  }

  window.speechSynthesis.speak(utterance)
  return utterance
}

export function stopSpeaking(): void {
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel()
  }
}
