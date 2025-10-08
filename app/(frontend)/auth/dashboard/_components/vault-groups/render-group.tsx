import { getSessionUser } from '@/hooks/user'
import { fetchGroupsData } from '@/hooks/vault-group'
import { useQuery } from '@tanstack/react-query';
import React from 'react'
import ViewGroupCard from './group-card';
import { VaultGroup } from '@prisma/client';


async function fetchData() {
    return await fetchGroupsData(await getSessionUser().then((data) => data?.user.id) as string)
}

export default function RenderGroup() {

    const { data: groups = [], isLoading, error } = useQuery({
        queryKey: ["groupList"],
        queryFn: fetchData,
    });

    return (
        <section className="p-6 flex flex-wrap items-start justify-evenly mt-5 rounded-md gap-4">
            {groups.length < 1 ? (
                <div className="flex items-center justify-center w-full mx-auto">
                    <h1 className="text-2xl font-bold dark:text-neutral-50 text-neutral-950 text-center">
                        No groups found.
                    </h1>
                </div>
            ) : (
                groups.map((item: VaultGroup) => (
                    <ViewGroupCard key={item.id} group={item} />
                ))
            )}
        </section>
    )
}
