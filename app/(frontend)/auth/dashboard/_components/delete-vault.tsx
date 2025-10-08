import { Button } from '@/components/ui/button'
import { DialogDescription, Dialog, DialogTrigger, DialogContent, DialogClose, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Trash2 } from 'lucide-react'
import React from 'react'
import axios, { AxiosError } from "axios";
import toast from 'react-hot-toast';
import queryClient from '@/lib/tanstack-query';
import { Vault } from '@prisma/client';


interface DeleteVaultProps {
    vaultId: string
    vaultName: string
}

export default function DeleteVault({ vaultId, vaultName }: DeleteVaultProps) {


    async function deleteVaultById() {
        await axios
            .delete(`/api/vault/delete?vaultId=${vaultId}`)
            .then((data) => {
                toast.success(data.data)
                queryClient.setQueryData(['vaultList'], (oldVaults: Vault[] = []) => {
                    return oldVaults.filter((vault) => vault.id !== vaultId)
                })
            })
            .catch((error: AxiosError) => {
                toast.error(error.response?.data as unknown as string || "Error Occurred")
            });
    }

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button size={"icon"} className='rounded-full p-2' variant={"destructive"}><Trash2  strokeWidth={2} /></Button>
            </DialogTrigger>
            <DialogContent className=' flex flex-col items-center'>
                <DialogHeader className=' w-full'>
                    <DialogTitle className=' text-left'>Are you sure you want to delete this vault ?</DialogTitle>
                </DialogHeader>
                <DialogDescription>
                    You are about to delete a vault titled {vaultName} from your collection.
                    Once deleted, this action cannot be undone. Please ensure that you no longer need
                    this vault or have saved any important information elsewhere before proceeding.
                </DialogDescription>
                <DialogFooter className='flex items-center justify-between  w-full'>
                    <DialogClose className='flex items-center justify-between  md:w-[50%] gap-5 mx-auto' >
                        <Button variant={"secondary"}>Cancel</Button>
                        <Button onClick={async () => deleteVaultById()} variant={"destructive"}>Delete  <Trash2 className='h-5 ml-1 w-5 ' strokeWidth={1.5} /></Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}