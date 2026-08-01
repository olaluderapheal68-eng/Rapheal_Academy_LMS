import { createContext, useContext, type ReactNode } from 'react'
import { usePersistentState } from '@/lib/usePersistentState'

export type QType = 'objective' | 'theory'

export interface Question {
  id: string
  qType: QType
  prompt: string
  /** Only used when qType === 'objective'. */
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
  /** Exams need admin sign-off before students/applicants can see or take them. */
  approved: boolean
}

const STORAGE_KEY = 'rapheal_exams_v2'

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
      approved: true,
      questions: [
        { id: 'p1', qType: 'objective', prompt: 'What is 8 + 5?', options: ['12', '13', '14', '15'], correctIndex: 1 },
        { id: 'p2', qType: 'objective', prompt: 'Which word rhymes with "cat"?', options: ['Dog', 'Hat', 'Cup', 'Run'], correctIndex: 1 },
        { id: 'p3', qType: 'objective', prompt: 'What comes next: 2, 4, 6, __?', options: ['7', '8', '9', '10'], correctIndex: 1 },
        { id: 'p4', qType: 'objective', prompt: 'Which of these is a fruit?', options: ['Carrot', 'Mango', 'Potato', 'Onion'], correctIndex: 1 },
        { id: 'p5', qType: 'objective', prompt: 'How many days are in a week?', options: ['5', '6', '7', '8'], correctIndex: 2 },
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
      approved: true,
      questions: [
        { id: 's1', qType: 'objective', prompt: 'Simplify: 3(x + 2) = ?', options: ['3x + 2', '3x + 6', 'x + 6', '3x + 5'], correctIndex: 1 },
        { id: 's2', qType: 'objective', prompt: 'Choose the correctly spelled word.', options: ['Recieve', 'Receive', 'Receeve', 'Receve'], correctIndex: 1 },
        { id: 's3', qType: 'objective', prompt: 'What is the square root of 81?', options: ['7', '8', '9', '11'], correctIndex: 2 },
        { id: 's4', qType: 'objective', prompt: 'Identify the noun in: "The dog ran fast."', options: ['ran', 'fast', 'dog', 'the'], correctIndex: 2 },
        { id: 's5', qType: 'objective', prompt: 'If x = 4, what is 2x + 3?', options: ['9', '10', '11', '12'], correctIndex: 2 },
        { id: 's6', qType: 'theory', prompt: 'In 3–4 sentences, explain why you want to join Rapheal Academy.', options: [], correctIndex: -1 },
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
      approved: true,
      questions: [
        { id: 'c1', qType: 'objective', prompt: 'Which number continues the sequence: 3, 9, 27, __?', options: ['54', '72', '81', '90'], correctIndex: 2 },
        { id: 'c2', qType: 'objective', prompt: 'Which of these is a noble gas?', options: ['Chlorine', 'Neon', 'Sodium', 'Oxygen'], correctIndex: 1 },
        { id: 'c3', qType: 'objective', prompt: 'Choose the antonym of "expand".', options: ['Grow', 'Contract', 'Extend', 'Widen'], correctIndex: 1 },
        { id: 'c4', qType: 'objective', prompt: 'A train travels 60km in 1.5 hours. What is its speed?', options: ['30km/h', '40km/h', '45km/h', '50km/h'], correctIndex: 1 },
        { id: 'c5', qType: 'objective', prompt: 'Which planet is known as the Red Planet?', options: ['Venus', 'Jupiter', 'Mars', 'Saturn'], correctIndex: 2 },
      ],
    },
    {
      id: 'class-ss1a-math',
      type: 'class',
      subject: 'Mathematics',
      scope: 'SS1A',
      date: 'Aug 04, 2026',
      time: '8:00 AM',
      durationMinutes: 45,
      createdBy: 'Mr. Chidi Okonkwo',
      approved: true,
      questions: [
        { id: 'm1', qType: 'objective', prompt: 'Solve for x: 2x + 6 = 14', options: ['3', '4', '5', '6'], correctIndex: 1 },
        { id: 'm2', qType: 'objective', prompt: 'What is the value of 7²?', options: ['14', '21', '49', '56'], correctIndex: 2 },
        { id: 'm3', qType: 'objective', prompt: 'Factorize: x² - 9', options: ['(x-3)(x+3)', '(x-9)(x+1)', '(x-3)²', '(x+9)(x-1)'], correctIndex: 0 },
        { id: 'm4', qType: 'objective', prompt: 'What is the LCM of 4 and 6?', options: ['10', '12', '18', '24'], correctIndex: 1 },
        { id: 'm5', qType: 'objective', prompt: 'Simplify: 3/4 + 1/2', options: ['1/2', '1', '5/4', '3/2'], correctIndex: 2 },
        { id: 'm6', qType: 'theory', prompt: 'Show your full working for solving x² - 5x + 6 = 0.', options: [], correctIndex: -1 },
      ],
    },
    {
      id: 'class-ss3a-furthermath',
      type: 'class',
      subject: 'Further Mathematics',
      scope: 'SS3A',
      date: 'Aug 06, 2026',
      time: '9:00 AM',
      durationMinutes: 60,
      createdBy: 'Mr. Chidi Okonkwo',
      approved: true,
      questions: [
        { id: 'f1', qType: 'objective', prompt: 'Differentiate y = x³ with respect to x.', options: ['3x²', 'x²', '3x', 'x³/3'], correctIndex: 0 },
        { id: 'f2', qType: 'objective', prompt: 'What is the derivative of a constant?', options: ['1', '0', 'x', 'Undefined'], correctIndex: 1 },
        { id: 'f3', qType: 'objective', prompt: 'Evaluate the limit of (x² - 1)/(x - 1) as x → 1.', options: ['0', '1', '2', 'Undefined'], correctIndex: 2 },
        { id: 'f4', qType: 'objective', prompt: 'What is the integral of 2x dx?', options: ['x²', 'x² + C', '2x²', '2 + C'], correctIndex: 1 },
      ],
    },
    {
      id: 'class-ss2b-chemistry',
      type: 'class',
      subject: 'Chemistry',
      scope: 'SS2B',
      date: 'Aug 06, 2026',
      time: '10:00 AM',
      durationMinutes: 50,
      createdBy: 'Mr. Bello Hassan',
      approved: true,
      questions: [
        { id: 'ch1', qType: 'objective', prompt: 'What is the atomic number of Oxygen?', options: ['6', '7', '8', '16'], correctIndex: 2 },
        { id: 'ch2', qType: 'objective', prompt: 'Which of these is a noble gas?', options: ['Chlorine', 'Neon', 'Sodium', 'Sulfur'], correctIndex: 1 },
        { id: 'ch3', qType: 'objective', prompt: 'What is the chemical formula for water?', options: ['CO2', 'H2O', 'O2', 'HO2'], correctIndex: 1 },
        { id: 'ch4', qType: 'objective', prompt: 'A solution with pH 3 is:', options: ['Strongly basic', 'Neutral', 'Acidic', 'Slightly basic'], correctIndex: 2 },
      ],
    },
  ]
}

interface ExamContextValue {
  exams: ExamRecord[]
  addExam: (exam: Omit<ExamRecord, 'id'>) => ExamRecord
  deleteExam: (id: string) => void
  approveExam: (id: string) => void
  getEntranceExam: (division: Division) => ExamRecord | undefined
}

const ExamContext = createContext<ExamContextValue | null>(null)

export function ExamProvider({ children }: { children: ReactNode }) {
  const [exams, setExams] = usePersistentState<ExamRecord[]>(STORAGE_KEY, seedExams)

  const addExam: ExamContextValue['addExam'] = (exam) => {
    const record: ExamRecord = { ...exam, id: `exam-${Date.now()}` }
    setExams((prev) => [record, ...prev])
    return record
  }

  const deleteExam = (id: string) => setExams((prev) => prev.filter((e) => e.id !== id))
  const approveExam = (id: string) => setExams((prev) => prev.map((e) => (e.id === id ? { ...e, approved: true } : e)))

  const getEntranceExam: ExamContextValue['getEntranceExam'] = (division) =>
    exams.find((e) => e.type === 'entrance' && e.scope === division && e.approved)

  return (
    <ExamContext.Provider value={{ exams, addExam, deleteExam, approveExam, getEntranceExam }}>
      {children}
    </ExamContext.Provider>
  )
}

export function useExams() {
  const ctx = useContext(ExamContext)
  if (!ctx) throw new Error('useExams must be used within ExamProvider')
  return ctx
}
