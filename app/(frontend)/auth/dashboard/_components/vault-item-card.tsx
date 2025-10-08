"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Vault } from "@prisma/client";
import { decryptSocketData } from "@/hooks/cryptr";
import DeleteVault from "./delete-vault";

// Type definition


// Props: receives vault data from parent
export default function ViewVaultModal({ vault }: { vault: Vault }) {


  return (
    <Card
      className="cursor-pointer transition-all hover:shadow-lg hover:scale-[1.02] w-full sm:w-[250px] rounded-2xl border"
    >
      <CardContent className="p-4 flex flex-col items-start justify-between space-y-2">
        <div>
          <h3 className="font-semibold text-lg">{vault.vaultName}</h3>

          <DeleteVault vaultId={vault.id} vaultName={vault.vaultName} />
        </div>
        <Button
          variant="outline"
          size="sm"
          className="w-full sm:w-auto mt-2"
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  );
}
