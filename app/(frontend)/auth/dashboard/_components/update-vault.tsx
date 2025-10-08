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
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import { Pencil } from "lucide-react";
import axios from "axios";
import { getSessionUser } from "@/hooks/user";
import { Vault } from "@prisma/client";
import queryClient from "@/lib/tanstack-query";
import { decryptSocketData } from "@/hooks/cryptr";

// ✅ Zod Schema
const updateVaultSchema = z.object({
    vaultName: z.string().min(2, { message: "Vault name must be at least 2 characters." }),
    userName: z.string().min(2, { message: "Username must be at least 2 characters." }),
    password: z.string().min(6, { message: "Password must be at least 6 characters." }),
    url: z.string().url().or(z.literal("")).optional(),
    notes: z.string().optional(),
});

type VaultFormValues = z.infer<typeof updateVaultSchema>;

export default function UpdateVault({ vault }: { vault: Vault }) {
    const [modalState, setModalState] = React.useState<boolean>(false)
    const [isPending, startTransition] = useTransition();

    const data = {
        userName: decryptSocketData(vault.userName),
        password: decryptSocketData(vault.password),
    }

    const form = useForm<VaultFormValues>({
        resolver: zodResolver(updateVaultSchema),
        defaultValues: {
            vaultName: vault.vaultName,
            userName: data.userName,
            password: data.password,
            url: vault.url!,
            notes: vault.notes!,
        },
    });



    function createVaultInsData(updatedVaultData: Vault, updatedVaultId: string) {
        console.log(updatedVaultData.vaultName);
        queryClient.setQueryData(['vaultList'], (oldVaults: Vault[] = []) => {
            return oldVaults.map((vault) =>
                vault.id === updatedVaultId ? { ...updatedVaultData } : vault
            )
        })

    }

    const onSubmit = (data: VaultFormValues) => {
        startTransition(async () => {
            try {
                // Example: POST to backend
                const validatedFields = updateVaultSchema.safeParse(data);
                if (validatedFields.error || !validatedFields.data) {
                    toast.error("Failed to validate fields");
                    return;
                }
                const unchanged =
                    data.vaultName === vault.vaultName &&
                    data.userName === data.userName &&
                    data.password === data.password &&
                    (data.url || "") === (vault.url || "") &&
                    (data.notes || "") === (vault.notes || "");

                if (unchanged) {
                    toast.error("No changes detected. Please modify at least one field.");
                    return;
                }
                const payload = {
                    ...validatedFields.data,
                    vaultId: vault.id
                }
                const response = await axios.put("/api/vault/update", payload)

                toast.success(response.data.message!)
                createVaultInsData(response.data.updatedVaultData as Vault, vault.id)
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
                            name="vaultName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Vault Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="My Vault" disabled={isPending} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="userName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Username</FormLabel>
                                    <FormControl>
                                        <Input placeholder="john_doe" disabled={isPending} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Password</FormLabel>
                                    <FormControl>
                                        <Input type="password" disabled={isPending} placeholder="••••••••" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="url"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>URL (Optional)</FormLabel>
                                    <FormControl>
                                        <Input placeholder="https://example.com" disabled={isPending} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="notes"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Notes (Optional)</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            disabled={isPending}
                                            placeholder="Add any additional information here..."
                                            {...field}
                                        />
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
