import { encryptSocketData } from "@/hooks/cryptr";
import db from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(request: NextRequest) {
  try {
    const { vaultName, userName, password, url, notes, vaultId } =
      await request.json();
    if (!vaultName || !userName || !password || !vaultId) {
      return new NextResponse("Missing Fields", { status: 400 });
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

    const data = await db.vault.update({
      where: {
        id: vaultId,
      },
      data: {
        vaultName,
        userName: encryptSocketData(userName),
        password: encryptSocketData(password),
        url,
        notes,
      },
    });

    return NextResponse.json(
      {
        updatedVaultData: data,
        message: "Vault Updated Successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.log(error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
