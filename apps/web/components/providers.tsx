"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import { LayoutProvider } from "@/hooks/use-layout"
import { SessionProvider } from "next-auth/react"
import { AuthProviderWrapper } from "./authProvider"
import { AuthProvider } from "@/contexts/auth-context"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      enableColorScheme
    >
      <LayoutProvider>
        <SessionProvider>
          <AuthProviderWrapper>
            <AuthProvider>
              {children}
            </AuthProvider>
          </AuthProviderWrapper>
        </SessionProvider>
      </LayoutProvider>
    </NextThemesProvider>
  )
}
