import db from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(request: NextRequest) {
  try {
    const { groupName, groupId } = await request.json();
    if (!groupName) {
      return new NextResponse("Missing Fields", { status: 400 });
    }

    const checkIfExists = await db.vaultGroup.findUnique({
      where: {
        id: groupId,
      },
      select: {
        name: true,
      },
    });
    if (!checkIfExists)
      return new NextResponse("Vault not found", { status: 404 });

    const data = await db.vaultGroup.update({
      where: {
        id: groupId,
      },
      data: {
      name: groupName
      },
    });

    return NextResponse.json(
      {
        updatedGroupData: data,
        message: "Vault Updated Successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.log(error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
