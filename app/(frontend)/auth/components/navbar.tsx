"use client"
import React from 'react'
import ThemeSwitcher from '@/components/theme-switcher'
import Link from 'next/link'
import { LockIcon, Notebook } from 'lucide-react'
import { DEFAULT_LOGIN_REDIRECT } from '@/routes'


export default function Navbar() {
    return (
        <header className="bg-neutral-100 dark:bg-neutral-800 shadow-md py-4 px-6 flex items-center justify-between absolute w-full ">
            <Link href={DEFAULT_LOGIN_REDIRECT} className="flex items-center gap-2 dark:text-white" prefetch={false}>
                <LockIcon className="w-6 h-6" />
                <span className="text-xl font-bold leading-tight tracking-tighter">LockBox</span>
            </Link>
            <div>
                <ThemeSwitcher />
            </div>
        </header>
    )
}
