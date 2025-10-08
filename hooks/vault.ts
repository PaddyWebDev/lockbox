"use server";

import db from "@/lib/db";

export async function getVault(vaultId: string) {
  return await db.vault.findUnique({
    where: {
      id: vaultId,
    },
  });
}

export async function getVaultByUserId(userId: string) {
  return await db.vault.findMany({
    where: {
      userId: userId,
    },
  });
}

export async function getVaultByGroupId(groupId: string){
  return await db.vault.findMany({
    where: {
      vaultGroupId: groupId
    }
  })
}
