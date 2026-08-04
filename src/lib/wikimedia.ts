// Real, verified Wikimedia Commons photos (not guessed/fabricated URLs —
// every filename below came back from an actual search). Special:FilePath
// is Wikimedia's own stable redirect built specifically for hotlinking.
// Most are CC-BY-SA/CC-BY, which requires attribution — see the credit
// line rendered under the Gallery and Facilities pages.
export function wm(filename: string, width = 800) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=${width}`
}

export const schoolPhotos = {
  classroom1: 'Classroom_with_students.JPG',
  classroom2: 'Classroom_Picture_1.JPG',
  classroom3: 'Students_are_learning_in_the_classroom.jpg',
  scienceLab: 'Physics_Lab_Kenyatta_Univ_Nairobi_May19_R1600590.jpg',
  ictLab: 'School_Computer_Lab.jpg',
  library1: 'Student_reading_a_book_in_the_library.jpg',
  library2: 'Students_Reading_at_Tables_in_School_Library(GN08836).jpg',
  footballField1: 'Lakewood_High_School_Football_Field.jpg',
  footballField2: 'Benchamaracharungsarit_School_Football_Field_3.jpg',
  swimmingPool: 'Kaikohe_School_Swimming_Pool_(24333714174).jpg',
  culturalDay: 'Performing_arts_by_Primary_School_students_03.jpg',
  dormitory: 'Mfantsipim_dormitory.JPG',
  schoolBus: 'GMC_Blue_Bird_CV200_school_bus.jpg',
  schoolNurse: "School_nurse_checks_student's_health.jpg",
} as const
