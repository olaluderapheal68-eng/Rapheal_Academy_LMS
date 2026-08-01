// Shared demo data for the parent portal — one entry per child, referenced
// by every parent page so switching the child selector actually changes
// what you see everywhere, not just the label.

export interface Child {
  id: string
  name: string
  classLabel: string
}

export const children: Child[] = [
  { id: 'tunde', name: 'Tunde Adebayo', classLabel: 'SS1A' },
  { id: 'ngozi', name: 'Ngozi Adebayo', classLabel: 'Primary 4' },
]

export const scheduleByChild: Record<string, { time: string; classes: string[] }[]> = {
  tunde: [
    { time: '8:00 – 8:45', classes: ['Mathematics', 'English', 'Biology', 'Mathematics', 'Chemistry'] },
    { time: '8:45 – 9:30', classes: ['English', 'Mathematics', 'Chemistry', 'Physics', 'English'] },
    { time: '9:45 – 10:30', classes: ['Physics', 'Biology', 'Mathematics', 'English', 'Literature'] },
  ],
  ngozi: [
    { time: '8:00 – 8:40', classes: ['Numeracy', 'Literacy', 'Basic Science', 'Numeracy', 'Creative Arts'] },
    { time: '8:40 – 9:20', classes: ['Literacy', 'Numeracy', 'Social Studies', 'Handwriting', 'Literacy'] },
    { time: '9:35 – 10:15', classes: ['Basic Science', 'Phonics', 'Numeracy', 'Music', 'Games'] },
  ],
}

export const attendanceByChild: Record<string, string[][]> = {
  tunde: [
    ['P', 'P', 'P', 'P', 'P'],
    ['P', 'P', 'A', 'P', 'P'],
    ['P', 'L', 'P', 'P', 'P'],
    ['P', 'P', 'P', 'P', 'P'],
  ],
  ngozi: [
    ['P', 'P', 'P', 'P', 'P'],
    ['P', 'P', 'P', 'P', 'P'],
    ['P', 'P', 'P', 'L', 'P'],
    ['A', 'P', 'P', 'P', 'P'],
  ],
}

export const examsByChild: Record<string, { upcoming: { subject: string; date: string }[]; past: { subject: string; date: string; score: string }[] }> = {
  tunde: {
    upcoming: [
      { subject: 'Mathematics', date: 'Aug 04, 2026' },
      { subject: 'Chemistry', date: 'Aug 06, 2026' },
      { subject: 'English Language', date: 'Aug 08, 2026' },
    ],
    past: [
      { subject: 'Biology', date: 'Jun 12, 2026', score: '84 / 100' },
      { subject: 'Physics', date: 'Jun 10, 2026', score: '77 / 100' },
      { subject: 'Literature', date: 'Jun 08, 2026', score: '91 / 100' },
    ],
  },
  ngozi: {
    upcoming: [
      { subject: 'Numeracy', date: 'Aug 05, 2026' },
      { subject: 'Literacy', date: 'Aug 07, 2026' },
    ],
    past: [
      { subject: 'Basic Science', date: 'Jun 11, 2026', score: '38 / 40' },
      { subject: 'Social Studies', date: 'Jun 09, 2026', score: '33 / 40' },
    ],
  },
}

export const resultsByChild: Record<string, { subject: string; ca: number; exam: number; total: number; grade: string }[]> = {
  tunde: [
    { subject: 'Mathematics', ca: 28, exam: 58, total: 86, grade: 'A' },
    { subject: 'English Language', ca: 24, exam: 52, total: 76, grade: 'B' },
    { subject: 'Chemistry', ca: 27, exam: 50, total: 77, grade: 'B' },
    { subject: 'Biology', ca: 30, exam: 60, total: 90, grade: 'A' },
  ],
  ngozi: [
    { subject: 'Numeracy', ca: 18, exam: 38, total: 56, grade: 'B' },
    { subject: 'Literacy', ca: 19, exam: 40, total: 59, grade: 'A' },
    { subject: 'Basic Science', ca: 17, exam: 35, total: 52, grade: 'B' },
  ],
}

export const assignmentsByChild: Record<string, { subject: string; title: string; due: string; status: string; grade?: string }[]> = {
  tunde: [
    { subject: 'Mathematics', title: 'Quadratic equations worksheet', due: 'Aug 02, 2026', status: 'Pending' },
    { subject: 'English Language', title: 'Comprehension passage 4', due: 'Aug 03, 2026', status: 'Pending' },
    { subject: 'Chemistry', title: 'Lab report — titration', due: 'Jul 29, 2026', status: 'Submitted' },
    { subject: 'Biology', title: 'Cell structure diagram', due: 'Jul 20, 2026', status: 'Graded', grade: '18/20' },
  ],
  ngozi: [
    { subject: 'Numeracy', title: 'Addition & subtraction sheet', due: 'Aug 01, 2026', status: 'Pending' },
    { subject: 'Literacy', title: 'Short story — "My Weekend"', due: 'Jul 30, 2026', status: 'Submitted' },
    { subject: 'Basic Science', title: 'Draw & label a plant', due: 'Jul 22, 2026', status: 'Graded', grade: '9/10' },
  ],
}
