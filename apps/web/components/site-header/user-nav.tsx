"use client"

import { useSession, signOut } from "next-auth/react"
import Link from "next/link"
import { LogIn, LogOut, User } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"


import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { JSX } from "react"

export function UserNav(): JSX.Element {
  const { data: session, status } = useSession()

  if (status === "loading") {
    return (
      <Button variant="ghost" size="icon" className="h-8 w-8" disabled>
        <User className="h-4 w-4" />
        <span className="sr-only">Loading...</span>
      </Button>
    )
  }

  if (!session?.user) {
    return (
      <Button asChild variant="ghost" className="h-8">
        <Link href="/auth/signin">
          <LogIn className="h-4 w-4" />
          <span className="">Sign In</span>
        </Link>
      </Button>
    )
  }

  return (

    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 capitalize">
          {session.user.image ? (
            <Avatar className="h-10 ">
              <AvatarImage src={session.user.image || ''} alt={session.user.name || ''} />
              <AvatarFallback className="">

              </AvatarFallback>
            </Avatar>
          ) : (
            <>
              <User className="h-4 w-4" />  {session.user.name}
            </>
          )}
          <span className="sr-only">User menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{session.user.name}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {session.user.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <Button
              variant="ghost"
              size="sm"
              className="justify-start pl-0 h-7"
              asChild
            >
              <Link href="/profile">
                {/* <User className="mr-2 h-3 w-2" /> */}
                Profile
              </Link>
            </Button>
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            Billing
            <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Button
              variant="ghost"
              size="sm"
              className="justify-start pl-0 h-7"
              asChild
            >
              <Link href="/settings">
                {/* <UsersSettings className="mr-2 h-4 w-4" /> */}
                Settings
              </Link>
            </Button>

            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <Button
            variant="ghost"
            size="sm"
            className="justify-start pl-0 h-7 text-red-600 hover:text-red-700 hover:bg-red-50"
            onClick={() => signOut()}
          >
            {/* <LogOut className="mr-2 h-4 w-4" /> */}
            Log out
          </Button>
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}