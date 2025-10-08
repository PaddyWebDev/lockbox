import db from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(request: NextRequest) {
  try {
    const vaultId = request.nextUrl.searchParams.get("vaultId");
    if (!vaultId) {
      return new NextResponse("Vault id is required", { status: 400 });
    }

    const checkIfExists = await db.vault.findUnique({
      where: {
        id: vaultId,
      },
      select: {
        vaultName: true,
      },
    });
    if (!checkIfExists)
      return new NextResponse("Vault not found", { status: 404 });

    const status = await db?.vault.delete({
      where: {
        id: vaultId,
      },
    });

    return status
      ? new NextResponse("Deleted Successfully", { status: 200 })
      : new NextResponse("Invalid Vault Id", { status: 400 });
  } catch (error) {
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
