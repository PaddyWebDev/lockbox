"use client";

import * as React from "react";
import { useTransition, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import axios from "axios";
import { Vault, VaultGroup } from "@prisma/client";
import { getSessionUser } from "@/hooks/user";

const addVaultSchema = z.object({
  groupId: z.string().min(1, "Select a group"),
});

type AddVaultFormValues = z.infer<typeof addVaultSchema>;

interface AddVaultToGroupModalProps {
  vault: Vault;
  groups: VaultGroup[];
  onUpdated?: (vault: Vault) => void; // callback after success
}

export default function AddVaultToGroupModal({ vault, groups, onUpdated }: AddVaultToGroupModalProps) {
  const [isPending, startTransition] = useTransition();

  const form = useForm<AddVaultFormValues>({
    resolver: zodResolver(addVaultSchema),
    defaultValues: { groupId: vault.vaultGroupId || "" },
  });

  const onSubmit = (data: AddVaultFormValues) => {
    startTransition(async () => {
      try {
        const validated = addVaultSchema.safeParse(data);
        if (!validated.success) {
          toast.error("Please select a group");
          return;
        }

        const response = await axios.patch("/api/group/add-vault", {
          vaultId: vault.id,
          groupId: validated.data.groupId,
          userId: await getSessionUser().then((data) => data?.user.id)
        });

        toast.success("Vault added to group successfully");
        if (onUpdated) onUpdated(response.data.updatedVault);
        form.reset();
      } catch (err: any) {
        console.error(err);
        toast.error(err?.response?.data?.error || "Error adding vault to group");
      }
    });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          Add to Group
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-md w-[90%] sm:w-[400px] rounded-2xl">
        <DialogHeader>
          <DialogTitle>Add Vault to Group</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-2">
            <FormField
              control={form.control}
              name="groupId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Select Group</FormLabel>
                  <FormControl>
                    <Select {...field} value={field.value} onValueChange={(val) => field.onChange(val)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose a group" />
                      </SelectTrigger>
                      <SelectContent>
                        {groups.map((group) => (
                          console.log(group.id),
                          <SelectItem key={group.id} value={group.id}>
                            {group.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" disabled={isPending} className="w-full">
              {isPending ? "Adding..." : "Add to Group"}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
