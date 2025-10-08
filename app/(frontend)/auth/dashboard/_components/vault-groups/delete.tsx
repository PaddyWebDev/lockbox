import { Button } from '@/components/ui/button'
import { DialogDescription, Dialog, DialogTrigger, DialogContent, DialogClose, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Trash2 } from 'lucide-react'
import React from 'react'
import axios, { AxiosError } from "axios";
import toast from 'react-hot-toast';
import queryClient from '@/lib/tanstack-query';
import { Vault, VaultGroup } from '@prisma/client';


interface DeleteGroupProps {
    groupId: string
    groupName: string
}

export default function DeleteGroup({ groupId, groupName }: DeleteGroupProps) {

    async function deleteGroupById() {
        await axios
            .delete(`/api/group/delete?groupId=${groupId}`)
            .then((data) => {
                toast.success(data.data)
                queryClient.setQueryData(['groupList'], (prevGroups: Vault[] = []) => {
                    return prevGroups.filter((group) => group.id !== groupId)
                })
            })
            .catch((error: AxiosError) => {
                toast.error(error.response?.data as unknown as string || "Error Occurred")
            });
    }

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button size={"icon"} className='rounded-full p-2' variant={"destructive"}><Trash2 strokeWidth={2} /></Button>
            </DialogTrigger>
            <DialogContent className=' flex flex-col items-center'>
                <DialogHeader className=' w-full'>
                    <DialogTitle className=' text-left'>Are you sure you want to delete this Group ?</DialogTitle>
                </DialogHeader>
                <DialogDescription>
                    You are about to delete a group titled {groupName} from your collection.
                    Once deleted, this action cannot be undone. Please ensure that you no longer need
                    this group or have saved any important information elsewhere before proceeding.
                </DialogDescription>
                <DialogFooter className='flex items-center justify-between  w-full'>
                    <DialogClose className='flex items-center justify-between  md:w-[50%] gap-5 mx-auto' >
                        <Button variant={"secondary"}>Cancel</Button>
                        <Button onClick={async () => deleteGroupById()} variant={"destructive"}>Delete  <Trash2 className='h-5 ml-1 w-5 ' strokeWidth={1.5} /></Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}