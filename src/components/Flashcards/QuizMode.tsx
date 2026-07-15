"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Check, X, RefreshCw } from "lucide-react"

export default function QuizMode() {
  const savedWords = useStore((s) => s.savedWords)

  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)
  const [started, setStarted] = useState(false)

  const questions = useMemo(() => {
    if (savedWords.length < 2) return []
    const words = [...savedWords].sort(() => Math.random() - 0.5).slice(0, 10)
    return words.map((w) => {
      const correct = w.result?.meanings[0]?.definitions[0]?.definition || ""
      const distractors = words
        .filter((o) => o.word !== w.word)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(
          (o) =>
            o.result?.meanings[0]?.definitions[0]?.definition || "No definition"
        )
      const options = [correct, ...distractors].sort(
        () => Math.random() - 0.5
      )
      return { word: w.word, correct, options }
    })
  }, [savedWords])

  if (questions.length < 2) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground/60 text-base">
          Save at least 2 words to start a quiz.
        </p>
      </div>
    )
  }

  const handleAnswer = (option: string) => {
    if (answered) return
    setSelected(option)
    setAnswered(true)
    if (option === questions[current].correct) {
      setScore((s) => s + 1)
    }
  }

  const next = () => {
    if (current < questions.length - 1) {
      setCurrent((c) => c + 1)
      setAnswered(false)
      setSelected(null)
    } else {
      setStarted(false)
      setCurrent(0)
      setScore(0)
      setAnswered(false)
      setSelected(null)
    }
  }

  if (!started) {
    return (
      <div className="text-center py-16">
        <p className="text-3xl font-bold text-foreground mb-3">
          Vocabulary Quiz
        </p>
        <p className="text-base text-muted-foreground mb-8">
          {questions.length} questions from your saved words
        </p>
        <Button onClick={() => setStarted(true)} size="lg">
          Start Quiz
        </Button>
      </div>
    )
  }

  const q = questions[current]

  return (
    <div className="max-w-lg mx-auto py-6">
      <div className="flex items-center justify-between mb-8">
        <span className="text-sm text-muted-foreground font-medium">
          {current + 1} / {questions.length}
        </span>
        <span className="text-sm text-muted-foreground font-medium">
          Score: {score}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="space-y-4"
        >
          <p className="text-xl font-semibold text-foreground text-center mb-8 leading-relaxed">
            Which definition matches <span className="text-accent">&ldquo;{q.word}&rdquo;</span>?
          </p>

          {q.options.map((option, i) => {
            const isCorrect = option === q.correct
            const isSelected = option === selected
            return (
              <button
                key={i}
                onClick={() => handleAnswer(option)}
                disabled={answered}
                className={`w-full text-left px-5 py-4 rounded-xl text-sm border transition-all leading-relaxed
                  ${
                    answered && isCorrect
                      ? "border-green-500 bg-green-500/10 text-green-500"
                      : answered && isSelected && !isCorrect
                        ? "border-red-500 bg-red-500/10 text-red-500"
                        : "border-border bg-card hover:bg-accent/5 text-foreground"
                  }
                  ${answered ? "cursor-default" : "cursor-pointer"}
                  disabled:opacity-80`}
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 shrink-0">
                    {answered && isCorrect && <Check className="w-4 h-4" />}
                    {answered && isSelected && !isCorrect && <X className="w-4 h-4" />}
                    {!answered && <span className="w-4 h-4 rounded-full border-2 border-muted-foreground/30 block" />}
                  </span>
                  <span>{option}</span>
                </div>
              </button>
            )
          })}
        </motion.div>
      </AnimatePresence>

      {answered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 text-center"
        >
          <Button onClick={next} size="lg" className="gap-2 text-base px-8">
            {current < questions.length - 1 ? (
              "Next Question"
            ) : (
              <>
                <RefreshCw className="w-4 h-4" />
                Restart Quiz
              </>
            )}
          </Button>
          {current === questions.length - 1 && (
            <p className="mt-4 text-base text-muted-foreground font-medium">
              Final score: {score} / {questions.length}
            </p>
          )}
        </motion.div>
      )}
    </div>
  )
}
