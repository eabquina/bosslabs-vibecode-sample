import postgres from "postgres";

// One small pool per app instance. BossLabs Cloud sets DATABASE_URL when a database is connected to the project.
let client: ReturnType<typeof postgres> | null = null;
let ready: Promise<unknown> | null = null;

export function sql() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set. Connect a database to this project.");
  client ??= postgres(process.env.DATABASE_URL, { max: 3, ssl: "require", idle_timeout: 20 });
  return client;
}

// Creates the table the first time the app talks to its database. A failed attempt is forgotten, so the next request
// tries again instead of repeating the old error until the app restarts.
export function ensureSchema() {
  ready ??= sql()`
    create table if not exists entries (
      id serial primary key,
      message text not null check (length(message) between 1 and 280),
      created_at timestamptz not null default now()
    )`.catch((error) => {
    ready = null;
    throw error;
  });
  return ready;
}
