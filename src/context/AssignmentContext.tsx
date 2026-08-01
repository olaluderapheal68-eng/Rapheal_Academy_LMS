import { createContext, useContext, type ReactNode } from 'react'
import { usePersistentState } from '@/lib/usePersistentState'
import { rosters } from '@/lib/rosters'

export interface AssignmentEntry {
  id: string
  title: string
  subject: string
  cls: string
  student: string
  dueDate: string
  maxGrade: number
  createdBy: string
  status: 'Not submitted' | 'Submitted' | 'Graded'
  submissionText: string
  submittedAt: string
  grade: number | null
  feedback: string
}

const STORAGE_KEY = 'rapheal_assignments_v1'

function seed(): AssignmentEntry[] {
  return [
    {
      id: 'a1', title: 'Quadratic equations worksheet', subject: 'Mathematics', cls: 'SS1A', student: 'Tunde Adebayo',
      dueDate: 'Aug 02, 2026', maxGrade: 20, createdBy: 'Mr. Chidi Okonkwo',
      status: 'Submitted', submittedAt: 'Jul 29, 8:42 PM', grade: null, feedback: '',
      submissionText: 'Q1: x = 2 or x = -5 (factored as (x-2)(x+5)=0)\nQ2: x = (-3 ± √29)/4\nQ3: x = 1 ± √6\nFull working attached for all 8 questions.',
    },
    {
      id: 'a2', title: 'Quadratic equations worksheet', subject: 'Mathematics', cls: 'SS1A', student: 'Chioma Eze',
      dueDate: 'Aug 02, 2026', maxGrade: 20, createdBy: 'Mr. Chidi Okonkwo',
      status: 'Submitted', submittedAt: 'Jul 29, 6:15 PM', grade: null, feedback: '',
      submissionText: 'Q1: x = 2, x = -5\nQ2: x = (-3 ± √29)/4\nQ3: x = 1 ± √6\nQ4-8: full working attached.',
    },
    {
      id: 'a3', title: 'Comprehension passage 4', subject: 'English Language', cls: 'SS1A', student: 'Tunde Adebayo',
      dueDate: 'Aug 03, 2026', maxGrade: 20, createdBy: 'Mrs. Folake Adeyemi',
      status: 'Not submitted', submittedAt: '', grade: null, feedback: '', submissionText: '',
    },
    {
      id: 'a4', title: 'Trig ratios problem set', subject: 'Mathematics', cls: 'SS2B', student: 'Ifeoma Nwachukwu',
      dueDate: 'Jul 26, 2026', maxGrade: 20, createdBy: 'Mr. Chidi Okonkwo',
      status: 'Graded', submittedAt: 'Jul 26, 4:02 PM', grade: 17, feedback: 'Solid work — double-check the sign convention in Q6.',
      submissionText: 'sin θ = opp/hyp worked through all 10 problems, minor sign error on Q6.',
    },
    {
      id: 'a5', title: 'Trig ratios problem set', subject: 'Mathematics', cls: 'SS2B', student: 'David Okafor',
      dueDate: 'Jul 26, 2026', maxGrade: 20, createdBy: 'Mr. Chidi Okonkwo',
      status: 'Not submitted', submittedAt: '', grade: null, feedback: '', submissionText: '',
    },
    {
      id: 'a6', title: 'Addition & subtraction sheet', subject: 'Numeracy', cls: 'Primary 4', student: 'Ngozi Adebayo',
      dueDate: 'Aug 01, 2026', maxGrade: 10, createdBy: 'Mrs. Ada Nwosu',
      status: 'Not submitted', submittedAt: '', grade: null, feedback: '', submissionText: '',
    },
    {
      id: 'a7', title: 'Draw & label a plant', subject: 'Basic Science', cls: 'Primary 4', student: 'Ngozi Adebayo',
      dueDate: 'Jul 22, 2026', maxGrade: 10, createdBy: 'Mrs. Ada Nwosu',
      status: 'Graded', submittedAt: 'Jul 21, 3:10 PM', grade: 9, feedback: 'Neat labelling — well done!',
      submissionText: 'Drawing of a flowering plant with roots, stem, leaves, flower labelled.',
    },
  ]
}

interface AssignmentContextValue {
  assignments: AssignmentEntry[]
  createAssignment: (input: { title: string; subject: string; cls: string; dueDate: string; maxGrade: number; createdBy: string }) => void
  submitAssignment: (id: string, text: string) => void
  gradeAssignment: (id: string, grade: number, feedback: string) => void
  deleteAssignment: (id: string) => void
}

const AssignmentContext = createContext<AssignmentContextValue | null>(null)

export function AssignmentProvider({ children }: { children: ReactNode }) {
  const [assignments, setAssignments] = usePersistentState<AssignmentEntry[]>(STORAGE_KEY, seed)

  const createAssignment: AssignmentContextValue['createAssignment'] = ({ title, subject, cls, dueDate, maxGrade, createdBy }) => {
    const roster = rosters[cls] ?? []
    const entries: AssignmentEntry[] = roster.map((student) => ({
      id: `assign-${Date.now()}-${student.replace(/\s+/g, '')}`,
      title, subject, cls, student, dueDate, maxGrade, createdBy,
      status: 'Not submitted', submissionText: '', submittedAt: '', grade: null, feedback: '',
    }))
    setAssignments((prev) => [...entries, ...prev])
  }

  const submitAssignment: AssignmentContextValue['submitAssignment'] = (id, text) => {
    setAssignments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: 'Submitted', submissionText: text, submittedAt: 'Just now' } : a)),
    )
  }

  const gradeAssignment: AssignmentContextValue['gradeAssignment'] = (id, grade, feedback) => {
    setAssignments((prev) => prev.map((a) => (a.id === id ? { ...a, status: 'Graded', grade, feedback } : a)))
  }

  const deleteAssignment = (id: string) => setAssignments((prev) => prev.filter((a) => a.id !== id))

  return (
    <AssignmentContext.Provider value={{ assignments, createAssignment, submitAssignment, gradeAssignment, deleteAssignment }}>
      {children}
    </AssignmentContext.Provider>
  )
}

export function useAssignments() {
  const ctx = useContext(AssignmentContext)
  if (!ctx) throw new Error('useAssignments must be used within AssignmentProvider')
  return ctx
}
