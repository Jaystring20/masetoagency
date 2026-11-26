import { ArrowUpRight } from "lucide-react";
import type { LinkPageConfig } from "@/content/link-pages";

export function LinkPage({ config: c }: { config: LinkPageConfig }) {
  return (
    <main id="main" className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 py-16">
      <div className="flex flex-col items-center text-center">
        {c.avatar.kind === "wordmark" ? (
          <span className="text-3xl font-bold tracking-tight">{c.avatar.text}</span>
        ) : (
          <img
            src={c.avatar.src}
            alt={c.avatar.alt}
            width={88}
            height={88}
            className="photo size-22 object-cover"
          />
        )}
        <h1 className="display mt-5 text-5xl">
          {c.handle}
          <span className="text-muted-foreground">.</span>
        </h1>
        <p className="label-mono mt-3 text-muted-foreground">
          {c.name} · {c.bio}
        </p>
        <p className="mt-4 text-sm text-muted-foreground">{c.hint}</p>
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
