"use client";

import * as React from "react";
import { useTransition } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
    DialogClose,
} from "@/components/ui/dialog";

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import { Pencil } from "lucide-react";
import axios from "axios";
import { Vault, VaultGroup } from "@prisma/client";
import queryClient from "@/lib/tanstack-query";

// ✅ Zod Schema
const updateGroupSchema = z.object({
    groupName: z.string().min(2, { message: "Vault name must be at least 2 characters." }),
});

type GroupFormValues = z.infer<typeof updateGroupSchema>;

export default function UpdateGroup({ group }: { group: VaultGroup }) {
    const [modalState, setModalState] = React.useState<boolean>(false)
    const [isPending, startTransition] = useTransition();


    const form = useForm<GroupFormValues>({
        resolver: zodResolver(updateGroupSchema),
        defaultValues: {
            groupName: group.name,

        },
    });



    function createVaultInsData(updatedGroupData: VaultGroup, updatedGroupId: string) {
        queryClient.setQueryData(['groupList'], (prevGroups: Vault[] = []) => {
            return prevGroups.map((vault) =>
                vault.id === updatedGroupId ? { ...updatedGroupData } : vault
            )
        })

    }

    const onSubmit = (data: GroupFormValues) => {
        startTransition(async () => {
            try {
                const validatedFields = updateGroupSchema.safeParse(data);
                if (validatedFields.error || !validatedFields.data) {
                    toast.error("Failed to validate fields");
                    return;
                }
                const unchanged =
                    data.groupName === group.name


                if (unchanged) {
                    toast.error("No changes detected. Please modify at least one field.");
                    return;
                }
                const payload = {
                    ...validatedFields.data,
                    groupId: group.id
                }
                const response = await axios.put("/api/group/update", payload)

                toast.success(response.data.message!)
                createVaultInsData(response.data.updatedGroupData as VaultGroup, group.id)
                form.reset();
                setModalState(false)
            } catch (error: any) {
                console.log(error);
                toast.error(error.response.data || "Error Encountered")
            }
        });
    };

    return (
        <Dialog open={modalState} onOpenChange={setModalState}>
            <DialogTrigger asChild>
                <Button
                    size="icon"
                    className="rounded-full p-2"
                >
                    <Pencil strokeWidth={2} /></Button>
            </DialogTrigger>

            <DialogContent className="max-w-md w-[90%] sm:w-[400px] rounded-2xl" >
                <DialogHeader>
                    <DialogTitle>Update Vault</DialogTitle>
                    <DialogDescription>
                        change the details of this vault by modifying in the details below to securely store your credentials.
                    </DialogDescription>
                </DialogHeader>

                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="space-y-4 py-2"
                    >
                        <FormField
                            control={form.control}
                            name="groupName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Group Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="My Vault" disabled={isPending} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />


                        <Button type="submit" disabled={isPending} className="w-full">
                            {isPending ? "Creating..." : "Update Vault"}
                        </Button>


                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
