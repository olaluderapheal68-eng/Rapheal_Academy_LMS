import { useEffect, useState } from 'react'

/** Same as useState, but backed by localStorage so refreshing the page
 *  never wipes out anything the user typed, added, or deleted. */
export function usePersistentState<T>(key: string, initial: T | (() => T)) {
  const [state, setState] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      if (raw !== null) return JSON.parse(raw) as T
    } catch {
      // corrupt or unavailable storage — fall back to the default
    }
    return typeof initial === 'function' ? (initial as () => T)() : initial
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state))
    } catch {
      // storage unavailable — state still works for this session
    }
  }, [key, state])

  return [state, setState] as const
}
