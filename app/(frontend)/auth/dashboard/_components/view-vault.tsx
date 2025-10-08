import React from 'react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { decryptSocketData } from "@/hooks/cryptr";
import { Separator } from "@/components/ui/separator";
import { Vault } from '@prisma/client';


export default function ViewVault({ vault }: { vault: Vault }) {
    return (
        <Dialog>
            {/* Vault Preview */}
            <DialogTrigger asChild>

            </DialogTrigger>

            {/* Vault Details Modal */}
            <DialogContent className="max-w-md w-[90%] sm:w-[400px] rounded-2xl">
                <DialogHeader>
                    <DialogTitle>{vault.vaultName}</DialogTitle>
                    <DialogDescription>
                        Securely stored details for this vault.
                    </DialogDescription>
                </DialogHeader>

                <div className="mt-4 space-y-4 text-sm">
                    <div>
                        <p className="font-medium text-muted-foreground">Username</p>
                        <p className="break-all">{decryptSocketData(vault.userName)}</p>
                    </div>

                    <Separator />

                    <div>
                        <p className="font-medium text-muted-foreground">Password</p>
                        <p className="break-all">{decryptSocketData(vault.password)}</p>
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
