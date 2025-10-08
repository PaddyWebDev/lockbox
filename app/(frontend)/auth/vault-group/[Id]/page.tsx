"use client";
import React from 'react'

import { Search } from "lucide-react";
import { useState, useMemo } from "react";
import { ExclamationTriangleIcon } from "@radix-ui/react-icons";
import { Vault } from "@prisma/client";
import { getVaultByGroupId, getVaultByUserId } from "@/hooks/vault";
import { getSessionUser } from "@/hooks/user";
import { useQuery } from "@tanstack/react-query";
import { decryptSocketData } from "@/hooks/cryptr";
import CreateVault from '../../dashboard/_components/create-vault';
import VaultItemCard from '../../dashboard/_components/vault-item-card';



export default function VaultGroupPage() {

    async function fetchVaultList() {
        const session = await getSessionUser();
        const data = await getVaultByGroupId(session?.user.id!);
        return data;
    }

    const [search, setSearch] = useState("");

    const { data: vaultItems = [], isLoading, error } = useQuery({
        queryKey: ["vaultList"],
        queryFn: fetchVaultList,
    });

    const filteredVaults = useMemo(() => {
        const term = search.trim().toLowerCase();
        if (!term) return vaultItems;
        return vaultItems.filter(
            (item: Vault) =>
                item.vaultName.toLowerCase().includes(term) ||
                decryptSocketData(item.userName).toLowerCase().includes(term) ||
                item.url?.toLowerCase().includes(term)
        );
    }, [vaultItems, search]);




    if (isLoading)
        return (
            <div className="w-full min-h-dvh flex items-center justify-center dark:bg-neutral-950 bg-neutral-100">
                <h1 className="text-center mt-20 dark:text-neutral-50 text-neutral-950 text-2xl font-bold">
                    Loading vault...
                </h1>
            </div>
        );

    if (error)
        return (
            <div className="w-full min-h-dvh flex items-center justify-center dark:bg-neutral-950 bg-neutral-100">
                <h1 className="text-center mt-20 dark:text-red-500 text-red-600 text-2xl font-bold flex items-center gap-2">
                    Error Occurred <ExclamationTriangleIcon className="h-6 w-6" strokeWidth={2} />
                </h1>
            </div>
        );

    return (
        <section className="min-h-dvh bg-gray-50 dark:bg-neutral-900 text-gray-900 dark:text-white w-full">
            <div className="w-full flex justify-end mt-[10dvh]">
                <CreateVault />
            </div>

            <div className="w-[90dvw] mx-auto mt-5">
                <div className="flex md:w-[35rem] mx-auto mt-8 items-center justify-start gap-2 w-full bg-white dark:bg-neutral-800 rounded-lg shadow px-3 py-2 border dark:border-neutral-700">
                    <Search size={18} className="text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search vault..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="flex-1 bg-transparent outline-none text-sm"
                    />
                </div>

                <section className="p-6 flex flex-wrap items-start justify-evenly mt-5 rounded-md gap-4">
                    {filteredVaults.length < 1 ? (
                        <div className="flex items-center justify-center w-full mx-auto">
                            <h1 className="text-2xl font-bold dark:text-neutral-50 text-neutral-950 text-center">
                                No vault items found.
                            </h1>
                        </div>
                    ) : (
                        filteredVaults.map((item: Vault) => (
                            <VaultItemCard key={item.id} vault={item} />
                        ))
                    )}
                </section>



            </div>
        </section>
    );
}

