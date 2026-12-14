import Link from "next/link";
import { defaultLang } from "@/lib/i18n";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-start justify-center gap-5 px-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">404</p>
      <h1 className="text-[28px] font-semibold tracking-tight">
        That page does not exist.
      </h1>
      <Link
        href={`/${defaultLang}`}
        className="rounded-lg bg-accent px-4 py-2.5 text-[14px] font-medium text-accent-fg transition-colors hover:bg-accent-hover"
      >
        Back to Concurrent Minds
      </Link>
    </main>
  );
}
