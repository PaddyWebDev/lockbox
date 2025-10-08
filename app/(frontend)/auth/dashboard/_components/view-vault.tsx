'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import { EyeIcon, EyeOffIcon, CopyIcon } from 'lucide-react'
import toast from 'react-hot-toast'
import { Vault } from '@prisma/client'
import { decryptSocketData } from '@/hooks/cryptr'

export default function ViewVault({ vault }: { vault: Vault }) {

  let showPassword = false;

  const data = {
    userName: decryptSocketData(vault.userName),
    password: decryptSocketData(vault.password),
  }

  const copyToClipboard = (value: string) => {
    navigator.clipboard.writeText(value)
    toast.success('Copied to clipboard')
  }
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="icon" className="rounded-full p-2">
          <EyeIcon strokeWidth={2} />
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-md w-[90%] sm:w-[400px] rounded-2xl">
        <DialogHeader>
          <DialogTitle>{vault.vaultName}</DialogTitle>
          <DialogDescription>
            Securely stored details for this vault.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 space-y-4 text-sm">
          {/* Username */}
          <div className="flex items-start justify-between">
            <div>
              <p className="font-medium text-muted-foreground">Username</p>
              <p className="break-all">{data.userName}</p>
            </div>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => copyToClipboard(data.userName)}
            >
              <CopyIcon size={16} />
            </Button>
          </div>

          <Separator />

          {/* Password */}
          <div className="flex items-start justify-between">
            <div>
              <p className="font-medium text-muted-foreground">Password</p>
              <p className="break-all">
                {showPassword ? data.password : '•'.repeat(data.password.length)}
              </p>
            </div>
            <div className="flex gap-1">
              <Button
                size="icon"
                variant="ghost"
                onClick={() => {
                  showPassword = showPassword ? false : true
                }}
              >
                {showPassword ? <EyeOffIcon size={16} /> : <EyeIcon size={16} />}
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => copyToClipboard(data.password)}
              >
                <CopyIcon size={16} />
              </Button>
            </div>
          </div>

          {vault.url && (
            <>
              <Separator />
              <div>
                <p className="font-medium text-muted-foreground">URL</p>
                <a
                  href={vault.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline break-all"
                >
                  {vault.url}
                </a>
              </div>
            </>
          )}

          {vault.notes && (
            <>
              <Separator />
              <div>
                <p className="font-medium text-muted-foreground">Notes</p>
                <p className="break-words">{vault.notes}</p>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
