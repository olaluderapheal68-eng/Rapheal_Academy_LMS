import { useEffect, useState, type FormEvent } from 'react'
import { useMessages, PERSONAS } from '@/context/MessageContext'

export default function MessagesInbox({ persona }: { persona: string }) {
  const { threadsFor, otherParticipant, send, markRead } = useMessages()
  const allPersonas = Object.values(PERSONAS).filter((p) => p !== persona)

  const threads = [...threadsFor(persona)].sort(
    (a, b) => (b.messages[b.messages.length - 1]?.timestamp ?? 0) - (a.messages[a.messages.length - 1]?.timestamp ?? 0),
  )

  const [activeId, setActiveId] = useState<string | null>(threads[0]?.id ?? null)
  const [draft, setDraft] = useState('')
  const [composingTo, setComposingTo] = useState<string | null>(null)
  const [justSent, setJustSent] = useState(false)

  const activeThread = threads.find((t) => t.id === activeId) ?? null

  useEffect(() => {
    if (activeThread) markRead(activeThread.id, persona)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId])

  const startNew = (other: string) => {
    setComposingTo(other)
    const existing = threads.find((t) => otherParticipant(t, persona) === other)
    setActiveId(existing?.id ?? null)
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!draft.trim()) return
    const to = activeThread ? otherParticipant(activeThread, persona) : composingTo
    if (!to) return
    send(persona, to, draft)
    setDraft('')
    setComposingTo(null)
    setJustSent(true)
    setTimeout(() => setJustSent(false), 2000)
  }

  const recipientsWithoutThread = allPersonas.filter((p) => !threads.some((t) => otherParticipant(t, persona) === p))

  return (
    <div>
      {justSent && (
        <div className="mb-4 rounded-xl border border-accent/40 bg-accent/10 px-4 py-2 font-mono text-xs text-accent">
          ✓ Message sent — {activeThread ? otherParticipant(activeThread, persona) : composingTo} will see it next time they check Messages.
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-[1fr,1.4fr]">
        <div className="overflow-hidden rounded-2xl border border-line">
          {recipientsWithoutThread.length > 0 && (
            <div className="border-b border-line bg-surface-raised px-4 py-3">
              <p className="mb-2 font-mono text-[11px] text-ink-faint">Start a new conversation</p>
              <div className="flex flex-wrap gap-2">
                {recipientsWithoutThread.map((p) => (
                  <button key={p} onClick={() => startNew(p)} className={`rounded-full border px-3 py-1.5 text-xs ${composingTo === p ? 'border-accent bg-accent text-white' : 'border-line text-ink-muted hover:text-ink'}`}>
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="divide-y divide-line">
            {threads.map((t) => {
              const other = otherParticipant(t, persona)
              const last = t.messages[t.messages.length - 1]
              const unread = t.messages.some((m) => m.from !== persona && !m.read)
              return (
                <button
                  key={t.id}
                  onClick={() => { setActiveId(t.id); setComposingTo(null) }}
                  className={`flex w-full flex-col items-start gap-1 px-5 py-4 text-left transition-colors ${activeId === t.id ? 'bg-surface-raised' : 'bg-surface hover:bg-surface-raised'}`}
                >
                  <div className="flex w-full items-center justify-between">
                    <p className="font-display text-sm text-ink">{other}</p>
                    {unread && <span className="h-2 w-2 rounded-full bg-accent" />}
                  </div>
                  <p className="mt-1 line-clamp-1 text-xs text-ink-muted">{last?.text}</p>
                </button>
              )
            })}
            {threads.length === 0 && (
              <p className="px-5 py-6 text-center text-xs text-ink-faint">No conversations yet — start one above.</p>
            )}
          </div>
        </div>

        <div className="flex flex-col rounded-2xl border border-line p-6">
          {!activeThread && !composingTo ? (
            <div className="flex flex-1 items-center justify-center text-center text-sm text-ink-faint">
              Select a conversation, or start a new one.
            </div>
          ) : (
            <>
              <p className="mb-3 font-mono text-[11px] text-ink-faint">
                Conversation with {activeThread ? otherParticipant(activeThread, persona) : composingTo}
              </p>
              <div className="flex-1 space-y-3 overflow-y-auto">
                {activeThread?.messages.map((m) => (
                  <div key={m.id} className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${m.from === persona ? 'ml-auto rounded-tr-sm bg-accent text-white' : 'rounded-tl-sm bg-surface-raised text-ink'}`}>
                    {m.text}
                  </div>
                ))}
              </div>
              <form onSubmit={submit} className="mt-4 flex gap-2">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Write a message…"
                  className="flex-1 rounded-full border border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none"
                />
                <button type="submit" className="btn-primary !px-5 !py-2.5 text-xs">Send</button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
