import { NextResponse } from "next/server";
import prisma from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { name, userId } = await req.json();
    if (!name || !userId)
      return NextResponse.json({ error: "Missing data" }, { status: 400 });

    const group = await prisma.vaultGroup.create({
      data: { name, userId },
    });

    return NextResponse.json(
      { groupData: group, message: "Group Created Successfully" },
      {
        status: 201,
      }
    );
  } catch (error) {
    return new NextResponse("Internal Server Error");
  }
}
