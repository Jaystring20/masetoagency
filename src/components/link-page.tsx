import { ArrowUpRight } from "lucide-react";
import type { LinkPageConfig } from "@/content/link-pages";

export function LinkPage({ config: c }: { config: LinkPageConfig }) {
  return (
    <main id="main" className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 py-16">
      <div className="text-center">
        <h1 className="display text-5xl">
          {c.handle}
          <span className="text-muted-foreground">.</span>
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">{c.hint}</p>
      </div>
      <ul className="mt-10 space-y-3">
        {c.links.map((l, i) => (
          <li key={l.label}>
            <a
              href={l.href}
              className={`flex items-center justify-between gap-4 border px-5 py-4 transition-colors ${
                i === 0
                  ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90"
                  : "border-border hover:bg-primary hover:text-primary-foreground"
              }`}
            >
              <span>
                <span className="block font-medium">{l.label}</span>
                <span className="block text-xs opacity-70">{l.note}</span>
              </span>
              <ArrowUpRight className="size-4 shrink-0" />
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-10 flex justify-center">
        <a
          href={c.instagram.url}
          target="_blank"
          rel="noreferrer"
          className="border border-border px-4 py-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          Instagram {c.instagram.handle}
        </a>
      </div>
    </main>
  );
}
