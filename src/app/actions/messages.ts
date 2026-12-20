"use server";

import { refresh } from "next/cache";
import { requireOwner } from "@/lib/auth";
import { db } from "@/lib/db";

export async function markRead(id: string, read: boolean) {
  await requireOwner();
  await db.message.update({ where: { id }, data: { read } });
  refresh();
}

export async function deleteMessage(id: string) {
  await requireOwner();
  await db.message.delete({ where: { id } });
  refresh();
}
