"use server";

import { revalidatePath } from "next/cache";
import { ensureSchema, sql } from "@/lib/db";

export async function addEntry(formData: FormData) {
  const message = String(formData.get("message") ?? "").trim().slice(0, 280);
  if (!message) return;
  await ensureSchema();
  await sql()`insert into entries (message) values (${message})`;
  revalidatePath("/");
}
