import db from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(request: NextRequest) {
  try {
    const { vaultId, groupId, userId } = await request.json();
    if (!vaultId || !groupId) {
      return new NextResponse("vaultId and groupId are required", {
        status: 400,
      });
    }

    // Ensure the vault belongs to the user
    const vault = await db.vault.findUnique({
      where: { id: vaultId, userId: userId },
      select: { vaultName: true },
    });
    if (!vault) {
      return new NextResponse("Vault not found", {
        status: 404,
      });
    }

    // Ensure the group belongs to the user
    const group = await db.vaultGroup.findFirst({
      where: { id: groupId, userId: userId },
    });
    if (!group) {
      return new NextResponse("Group not found", {
        status: 404,
      });
    }

    // Update the vault with the groupId
    const updatedVault = await db.vault.update({
      where: { id: vaultId },
      data: { vaultGroupId: groupId },
    });

    return NextResponse.json({ message: "Vault added to group", updatedVault });
  } catch (error) {
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
