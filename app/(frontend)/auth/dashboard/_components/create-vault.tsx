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
import { Plus, X } from "lucide-react";
import axios from "axios";
import { getSessionUser } from "@/hooks/user";
import { Vault } from "@prisma/client";
import queryClient from "@/lib/tanstack-query";

// ✅ Zod Schema
const vaultSchema = z.object({
    vaultName: z.string().min(2, { message: "Vault name must be at least 2 characters." }),
    userName: z.string().min(2, { message: "Username must be at least 2 characters." }),
    password: z.string().min(6, { message: "Password must be at least 6 characters." }),
    url: z.string().url().or(z.literal("")).optional(),
    notes: z.string().optional(),
});

type VaultFormValues = z.infer<typeof vaultSchema>;

export default function CreateVault() {
    const [open, setOpen] = React.useState(false);
    const [isPending, startTransition] = useTransition();

    const form = useForm<VaultFormValues>({
        resolver: zodResolver(vaultSchema),
        defaultValues: {
            vaultName: "",
            userName: "",
            password: "",
            url: "",
            notes: "",
        },
    });
    function createVaultInsData(newVault: Vault) {
        queryClient.setQueryData(['vaultList'], (oldVaults: Vault[] = []) => {
            return oldVaults ? [...oldVaults, newVault] : [newVault]
        })
    }

    const onSubmit = (data: VaultFormValues) => {
        startTransition(async () => {
            try {
                // Example: POST to backend
                const validatedFields = vaultSchema.safeParse(data);
                if (validatedFields.error || !validatedFields.data) {
                    toast.error("Failed to validate fields");
                    return;
                }
                const payload = {
                    ...validatedFields.data,
                    userId: await getSessionUser().then((data) => data?.user.id)
                }
                const response = await axios.post("/api/vault/create", payload)

                toast.success(response.data.message!)
                createVaultInsData(response.data.vaultData as Vault)

                form.reset();
                setOpen(false);
            } catch (error: any) {
                toast.error(error.response.data || "Error Encountered")
            }
        });
    };

    return (
        <Dialog open={open} onOpenChange={setOpen} >
            <DialogTrigger asChild>
                <Button className="mt-5 sm:w-auto md:mr-8 mr-3"><Plus strokeWidth={2} />Create Vault</Button>
            </DialogTrigger>

            <DialogContent className="max-w-md w-[90%] sm:w-[400px] rounded-2xl" >
                <DialogHeader>
                    <DialogTitle>Create New Vault</DialogTitle>
                    <DialogDescription>
                        Fill out the details below to securely store your credentials.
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
                            {isPending ? "Creating..." : "Create Vault"}
                        </Button>


                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
