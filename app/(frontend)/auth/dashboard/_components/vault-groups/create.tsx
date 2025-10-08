"use client";

import * as React from "react";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import { Plus } from "lucide-react";
import axios from "axios";
import queryClient from "@/lib/tanstack-query";
import { VaultGroup } from "@prisma/client";
import { getSessionUser } from "@/hooks/user";

// ✅ Zod schema
const vaultGroupSchema = z.object({
    name: z.string().min(2, { message: "Group name must be at least 2 characters" }),
});

type VaultGroupFormValues = z.infer<typeof vaultGroupSchema>;

export default function CreateVaultGroup() {
    const [isPending, startTransition] = useTransition();

    const form = useForm<VaultGroupFormValues>({
        resolver: zodResolver(vaultGroupSchema),
        defaultValues: { name: "" },
    });


    function updateTheState(newGroup: VaultGroup) {
        queryClient.setQueryData(["groupList"], (oldGroups: VaultGroup[] = []) => {
            return oldGroups ? [...oldGroups, newGroup] : [newGroup]
        })
    }

    const onSubmit = (data: VaultGroupFormValues) => {
        startTransition(async () => {
            try {
                const validated = vaultGroupSchema.safeParse(data);
                if (!validated.success) {
                    toast.error("Invalid group name");
                    return;
                }

                const payload = {
                    ...validated.data,
                    userId: await getSessionUser().then((data) => data?.user.id)
                }
                const response = await axios.post("/api/group/create", payload);
                updateTheState(response.data.groupData)
                toast.success(response.data.message);
                form.reset();
            } catch (err: any) {
                console.log(err);
                toast.error(err?.response?.data || "Error creating vault group");
            }
        });
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button className="flex items-center gap-2">
                    <Plus size={16} /> Create Group
                </Button>
            </DialogTrigger>

            <DialogContent className="max-w-md w-[90%] sm:w-[400px] rounded-2xl">
                <DialogHeader>
                    <DialogTitle>Create Vault Group</DialogTitle>
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-2">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Group Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="My Vault Group" disabled={isPending} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <Button type="submit" disabled={isPending} className="w-full">
                            {isPending ? "Creating..." : "Create Group"}
                        </Button>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
