import { createContext, useContext, type ReactNode } from 'react'
import { usePersistentState } from '@/lib/usePersistentState'

// Fixed demo personas — one representative person per role, so messages
// sent by one role are genuinely visible to (and replyable by) the other.
export const PERSONAS = {
  admin: 'Admin Office',
  teacher: 'Mr. Chidi Okonkwo',
  student: 'Tunde Adebayo',
  parent: 'Mr. & Mrs. Adebayo',
} as const

export interface ChatMessage {
  id: string
  from: string
  text: string
  timestamp: number
  read: boolean
}

export interface Thread {
  id: string
  /** Exactly two participant names for a demo 1:1 thread. */
  participants: [string, string]
  messages: ChatMessage[]
}

const STORAGE_KEY = 'rapheal_messages_v1'

function seed(): Thread[] {
  const now = Date.now()
  return [
    {
      id: 'thread-teacher-student',
      participants: [PERSONAS.teacher, PERSONAS.student],
      messages: [
        { id: 'm1', from: PERSONAS.teacher, text: 'Great work on the quadratic equations worksheet — a couple of corrections attached.', timestamp: now - 86400000, read: true },
      ],
    },
    {
      id: 'thread-teacher-parent',
      participants: [PERSONAS.teacher, PERSONAS.parent],
      messages: [
        { id: 'm2', from: PERSONAS.teacher, text: 'Tunde is doing well this term — a quick note on the last test.', timestamp: now - 90000000, read: true },
      ],
    },
    {
      id: 'thread-admin-parent',
      participants: [PERSONAS.admin, PERSONAS.parent],
      messages: [
        { id: 'm3', from: PERSONAS.admin, text: 'Your tuition receipt for Term 2 is attached.', timestamp: now - 200000000, read: true },
      ],
    },
    {
      id: 'thread-admin-teacher',
      participants: [PERSONAS.admin, PERSONAS.teacher],
      messages: [
        { id: 'm4', from: PERSONAS.teacher, text: 'Can we get an extra ICT lab slot for SS2B?', timestamp: now - 50000000, read: false },
      ],
    },
    {
      id: 'thread-admin-student',
      participants: [PERSONAS.admin, PERSONAS.student],
      messages: [
        { id: 'm5', from: PERSONAS.admin, text: 'Reminder: bring your library card for the new term.', timestamp: now - 300000000, read: true },
      ],
    },
  ]
}

interface MessageContextValue {
  threads: Thread[]
  threadsFor: (persona: string) => Thread[]
  otherParticipant: (thread: Thread, persona: string) => string
  send: (persona: string, otherPersona: string, text: string) => void
  markRead: (threadId: string, persona: string) => void
  unreadCount: (persona: string) => number
}

const MessageContext = createContext<MessageContextValue | null>(null)

export function MessageProvider({ children }: { children: ReactNode }) {
  const [threads, setThreads] = usePersistentState<Thread[]>(STORAGE_KEY, seed)

  const threadsFor: MessageContextValue['threadsFor'] = (persona) =>
    threads.filter((t) => t.participants.includes(persona))

  const otherParticipant: MessageContextValue['otherParticipant'] = (thread, persona) =>
    thread.participants.find((p) => p !== persona) ?? thread.participants[0]

  const send: MessageContextValue['send'] = (persona, otherPersona, text) => {
    setThreads((prev) => {
      const existing = prev.find((t) => t.participants.includes(persona) && t.participants.includes(otherPersona))
      const newMsg: ChatMessage = { id: `msg-${Date.now()}`, from: persona, text, timestamp: Date.now(), read: false }
      if (existing) {
        return prev.map((t) => (t.id === existing.id ? { ...t, messages: [...t.messages, newMsg] } : t))
      }
      const newThread: Thread = { id: `thread-${Date.now()}`, participants: [persona, otherPersona], messages: [newMsg] }
      return [newThread, ...prev]
    })
  }

  const markRead: MessageContextValue['markRead'] = (threadId, persona) => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? { ...t, messages: t.messages.map((m) => (m.from !== persona ? { ...m, read: true } : m)) }
          : t,
      ),
    )
  }

  const unreadCount: MessageContextValue['unreadCount'] = (persona) =>
    threadsFor(persona).reduce((sum, t) => sum + t.messages.filter((m) => m.from !== persona && !m.read).length, 0)

  return (
    <MessageContext.Provider value={{ threads, threadsFor, otherParticipant, send, markRead, unreadCount }}>
      {children}
    </MessageContext.Provider>
  )
}

export function useMessages() {
  const ctx = useContext(MessageContext)
  if (!ctx) throw new Error('useMessages must be used within MessageProvider')
  return ctx
}
