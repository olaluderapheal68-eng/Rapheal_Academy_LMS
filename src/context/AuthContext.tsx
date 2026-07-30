import { createContext, useContext, useState, type ReactNode } from 'react'

export type Role = 'admin' | 'teacher' | 'student' | 'parent'

interface AuthUser {
  role: Role
  name: string
}

interface AuthContextValue {
  user: AuthUser | null
  login: (role: Role, name?: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

function getStoredUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem('lms-user')
    return raw ? (JSON.parse(raw) as AuthUser) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(getStoredUser)

  const login = (role: Role, name = roleDisplayName(role)) => {
    const nextUser = { role, name }
    setUser(nextUser)
    localStorage.setItem('lms-user', JSON.stringify(nextUser))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('lms-user')
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}

export function roleDisplayName(role: Role) {
  switch (role) {
    case 'admin':
      return 'Admin'
    case 'teacher':
      return 'Teacher'
    case 'student':
      return 'Student'
    case 'parent':
      return 'Parent'
  }
}
