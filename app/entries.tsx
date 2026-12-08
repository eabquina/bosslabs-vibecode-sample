import { connection } from "next/server";
import { ensureSchema, sql } from "@/lib/db";

export async function Entries() {
  await connection();
  await ensureSchema();
  const rows = await sql()<{ id: number; message: string; created_at: Date }[]>`
    select id, message, created_at from entries order by id desc limit 50`;
  if (rows.length === 0) return <p className="text-zinc-500">No entries yet. Be the first.</p>;
  return (
    <ul className="space-y-2">
      {rows.map((row) => (
        <li key={row.id} className="rounded border border-zinc-700 p-3">
          <p>{row.message}</p>
          <time className="text-xs text-zinc-500" dateTime={row.created_at.toISOString()}>
            {row.created_at.toISOString()}
          </time>
        </li>
      ))}
    </ul>
  );
}
