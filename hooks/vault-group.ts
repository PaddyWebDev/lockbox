"use server";

import db from "@/lib/db";
import { getSessionUser } from "./user";

export async function fetchGroupsData(userId: string) {
  return await db.vaultGroup.findMany({
    where: {
      userId: userId,
    },
  });
}

export async function fetchGroupsDataByUserId() {
  return await db.vaultGroup.findMany({
    where: {
      userId: await getSessionUser().then((data) => data?.user.id),
    },
  });
}
