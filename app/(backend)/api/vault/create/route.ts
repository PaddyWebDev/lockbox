import { encryptSocketData } from "@/hooks/cryptr";
import db from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { vaultName, userName, password, url, notes, userId } =
      await request.json();
    if (!vaultName || !userName || !password) {
      return new NextResponse("Missing Fields", { status: 400 });
    }

    if (!userId) {
      return new NextResponse("UserId is required", { status: 400 });
    }

    const data = await db.vault.create({
      data: {
        vaultName,
        userName: encryptSocketData(userName),
        password: encryptSocketData(password),
        url,
        notes,
        userId,
      },
    });

    return NextResponse.json(
      {
        vaultData: data,
        message: "Vault Created Successfully",
      },
      { status: 201 }
    );
  } catch (error) {
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
