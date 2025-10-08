"use client";

import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";
import {  VaultGroup } from "@prisma/client";
import UpdateGroup from "./update";
import DeleteGroup from "./delete";
import Link from "next/link";


export default function ViewGroupCard({ group }: { group: VaultGroup }) {


  return (
    <Link href={`/auth/vault-group/${group.id}`}>
      <Card
        className="cursor-pointer transition-all hover:shadow-lg hover:scale-[1.02] w-full sm:w-[250px] rounded-2xl border"
      >
        <CardContent className="p-4 flex space-x-3 items-center justify-between">
          <div className="">
            <h3 className="font-semibold text-lg">{group.name}</h3>
          </div>
          <div className="flex items-center gap-3">
            <UpdateGroup group={group} />
            <DeleteGroup groupId={group.id} groupName={group.name} />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
