"use client";

import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Vault, VaultGroup } from "@prisma/client";
import DeleteVault from "./delete-vault";
import ViewVault from "./view-vault";
import UpdateVault from "./update-vault";
import AddVaultToGroupModal from "./add-vault-group";
import queryClient from "@/lib/tanstack-query";
import { fetchGroupsData, fetchGroupsDataByUserId } from "@/hooks/vault-group";

// Type definition


// Props: receives vault data from parent
export default function ViewVaultModal({ vault }: { vault: Vault }) {

  const [vaultGroups, setVaultGroups] = React.useState<VaultGroup[]>([]);

  React.useEffect(() => {
    fetchGroupsDataByUserId().then(setVaultGroups).catch(console.error);
  }, []);
  return (
    <Card
      className="cursor-pointer transition-all hover:shadow-lg hover:scale-[1.02] w-full sm:w-[250px] rounded-2xl border"
    >
      <CardContent className="p-4 flex space-x-3 items-center justify-between">
        <div className="">
          <h3 className="font-semibold text-lg">{vault.vaultName}</h3>
        </div>
        <div className="flex items-center gap-3">
          <ViewVault vault={vault} />
          <UpdateVault vault={vault} />
          <DeleteVault vaultId={vault.id} vaultName={vault.vaultName} />
          <AddVaultToGroupModal
            vault={vault}
            groups={vaultGroups}
            onUpdated={(updatedVault: Vault) => {
              queryClient.setQueryData(["vaultList"], (oldVaults: Vault[] = []) =>
                oldVaults.map((v) => (v.id === updatedVault.id ? updatedVault : v))
              );
            }}
          />
        </div>
      </CardContent>
    </Card>
  );
}
