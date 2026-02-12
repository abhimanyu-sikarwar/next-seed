"use client"

import { createContext, useContext } from "react"

export interface User {
  id: string
  name?: string | null
  email?: string | null
  image?: string | null
}

export interface AuthContextType {
  user: User | null
  status: 'loading' | 'authenticated' | 'unauthenticated'
  signIn: () => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  status: 'unauthenticated',
  signIn: async () => {},
  signOut: async () => {},
})

export const AuthProvider = AuthContext.Provider

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}