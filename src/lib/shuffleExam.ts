import type { ExamRecord, Question } from '@/context/ExamContext'

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function shuffleQuestion(q: Question): Question {
  const order = shuffle(q.options.map((_, i) => i))
  const options = order.map((i) => q.options[i])
  const correctIndex = order.indexOf(q.correctIndex)
  return { ...q, options, correctIndex }
}

/** Returns a fresh copy of the exam with question order and each question's
 *  option order reshuffled, so no two attempts look identical. */
export function shuffleExam(exam: ExamRecord): ExamRecord {
  return { ...exam, questions: shuffle(exam.questions).map(shuffleQuestion) }
}
