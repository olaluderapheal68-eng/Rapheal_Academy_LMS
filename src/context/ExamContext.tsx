import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export interface Question {
  id: string
  prompt: string
  options: string[]
  correctIndex: number
}

export type ExamType = 'entrance' | 'class'
export type Division = 'Primary' | 'Secondary' | 'College'

export interface ExamRecord {
  id: string
  type: ExamType
  subject: string
  /** Division name for entrance exams (e.g. "Secondary"), class name for class exams (e.g. "SS1A"). */
  scope: string
  date: string
  time: string
  durationMinutes: number
  createdBy: string
  questions: Question[]
}

const STORAGE_KEY = 'rapheal_exams_v1'

function seedExams(): ExamRecord[] {
  return [
    {
      id: 'entrance-primary',
      type: 'entrance',
      subject: 'Numeracy & Literacy Assessment',
      scope: 'Primary',
      date: 'Aug 05, 2026',
      time: '9:00 AM',
      durationMinutes: 20,
      createdBy: 'Mrs. Ada Nwosu',
      questions: [
        { id: 'p1', prompt: 'What is 8 + 5?', options: ['12', '13', '14', '15'], correctIndex: 1 },
        { id: 'p2', prompt: 'Which word rhymes with "cat"?', options: ['Dog', 'Hat', 'Cup', 'Run'], correctIndex: 1 },
        { id: 'p3', prompt: 'What comes next: 2, 4, 6, __?', options: ['7', '8', '9', '10'], correctIndex: 1 },
        { id: 'p4', prompt: 'Which of these is a fruit?', options: ['Carrot', 'Mango', 'Potato', 'Onion'], correctIndex: 1 },
        { id: 'p5', prompt: 'How many days are in a week?', options: ['5', '6', '7', '8'], correctIndex: 2 },
      ],
    },
    {
      id: 'entrance-secondary',
      type: 'entrance',
      subject: 'Mathematics & English Aptitude Test',
      scope: 'Secondary',
      date: 'Aug 06, 2026',
      time: '10:00 AM',
      durationMinutes: 30,
      createdBy: 'Mr. Chidi Okonkwo',
      questions: [
        { id: 's1', prompt: 'Simplify: 3(x + 2) = ?', options: ['3x + 2', '3x + 6', 'x + 6', '3x + 5'], correctIndex: 1 },
        { id: 's2', prompt: 'Choose the correctly spelled word.', options: ['Recieve', 'Receive', 'Receeve', 'Receve'], correctIndex: 1 },
        { id: 's3', prompt: 'What is the square root of 81?', options: ['7', '8', '9', '11'], correctIndex: 2 },
        { id: 's4', prompt: 'Identify the noun in: "The dog ran fast."', options: ['ran', 'fast', 'dog', 'the'], correctIndex: 2 },
        { id: 's5', prompt: 'If x = 4, what is 2x + 3?', options: ['9', '10', '11', '12'], correctIndex: 2 },
      ],
    },
    {
      id: 'entrance-college',
      type: 'entrance',
      subject: 'General Aptitude & Reasoning Test',
      scope: 'College',
      date: 'Aug 07, 2026',
      time: '10:00 AM',
      durationMinutes: 35,
      createdBy: 'Mrs. Grace Umeh',
      questions: [
        { id: 'c1', prompt: 'Which number continues the sequence: 3, 9, 27, __?', options: ['54', '72', '81', '90'], correctIndex: 2 },
        { id: 'c2', prompt: 'Which of these is a noble gas?', options: ['Chlorine', 'Neon', 'Sodium', 'Oxygen'], correctIndex: 1 },
        { id: 'c3', prompt: 'Choose the antonym of "expand".', options: ['Grow', 'Contract', 'Extend', 'Widen'], correctIndex: 1 },
        { id: 'c4', prompt: 'A train travels 60km in 1.5 hours. What is its speed?', options: ['30km/h', '40km/h', '45km/h', '50km/h'], correctIndex: 1 },
        { id: 'c5', prompt: 'Which planet is known as the Red Planet?', options: ['Venus', 'Jupiter', 'Mars', 'Saturn'], correctIndex: 2 },
      ],
    },
    {
      id: 'class-ss1a-math',
      type: 'class',
      subject: 'Mathematics',
      scope: 'SS1A',
      date: 'Aug 04, 2026',
      time: '8:00 AM',
      durationMinutes: 90,
      createdBy: 'Mr. Chidi Okonkwo',
      questions: [],
    },
    {
      id: 'class-ss3a-furthermath',
      type: 'class',
      subject: 'Further Mathematics',
      scope: 'SS3A',
      date: 'Aug 06, 2026',
      time: '9:00 AM',
      durationMinutes: 75,
      createdBy: 'Mr. Chidi Okonkwo',
      questions: [],
    },
  ]
}

interface ExamContextValue {
  exams: ExamRecord[]
  addExam: (exam: Omit<ExamRecord, 'id'>) => ExamRecord
  getEntranceExam: (division: Division) => ExamRecord | undefined
}

const ExamContext = createContext<ExamContextValue | null>(null)

export function ExamProvider({ children }: { children: ReactNode }) {
  const [exams, setExams] = useState<ExamRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) return JSON.parse(raw) as ExamRecord[]
    } catch {
      // ignore corrupt storage
    }
    return seedExams()
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(exams))
    } catch {
      // storage unavailable — exams still work for this session
    }
  }, [exams])

  const addExam: ExamContextValue['addExam'] = (exam) => {
    const record: ExamRecord = { ...exam, id: `exam-${Date.now()}` }
    setExams((prev) => [record, ...prev])
    return record
  }

  const getEntranceExam: ExamContextValue['getEntranceExam'] = (division) =>
    exams.find((e) => e.type === 'entrance' && e.scope === division)

  return (
    <ExamContext.Provider value={{ exams, addExam, getEntranceExam }}>
      {children}
    </ExamContext.Provider>
  )
}

export function useExams() {
  const ctx = useContext(ExamContext)
  if (!ctx) throw new Error('useExams must be used within ExamProvider')
  return ctx
}
