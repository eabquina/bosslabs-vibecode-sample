import { Suspense } from "react";
import { addEntry } from "./actions";
import { Entries } from "./entries";

export default function Home() {
  return (
    <main className="mx-auto max-w-xl p-8 space-y-6">
      <h1 className="text-2xl font-semibold">VibeCode guestbook</h1>
      <form action={addEntry} className="flex gap-2">
        <input name="message" required maxLength={280} placeholder="Say hello"
          className="flex-1 rounded border border-zinc-600 bg-transparent px-3 py-2" />
        <button type="submit" className="rounded bg-cyan-500 px-4 py-2 font-medium text-black">Sign</button>
      </form>
      <Suspense fallback={<p className="text-zinc-500">Loading entries…</p>}>
        <Entries />
      </Suspense>
    </main>
  );
}
