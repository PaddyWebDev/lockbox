import db from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(request: NextRequest) {
  try {
    const groupId = request.nextUrl.searchParams.get("groupId");
    if (!groupId) {
      return new NextResponse("Group id is required", { status: 400 });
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
      return new NextResponse("Group not found", { status: 404 });

    const status = await db.vaultGroup.delete({
      where: {
        id: groupId,
      },
    });

    return status
      ? new NextResponse("Deleted Successfully", { status: 200 })
      : new NextResponse("Invalid Group Id", { status: 400 });
  } catch (error) {
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
