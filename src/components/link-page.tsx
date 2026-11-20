import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { LinkPageConfig } from "@/content/link-pages";
import { buildWhatsAppUrl } from "@/lib/talent-whatsapp";

export function LinkPage({ config: c }: { config: LinkPageConfig }) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 py-16">
      <div className="text-center">
        <h1 className="display text-5xl">{c.name}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{c.bio}</p>
      </div>
      <ul className="mt-12 space-y-3">
        {c.links.map((l) => {
          const href = l.href === "whatsapp" ? buildWhatsAppUrl(c.whatsappIntro) : l.href;
          const external = l.href === "whatsapp";
          const className =
            "flex items-center justify-between gap-4 border border-border px-5 py-4 transition-colors hover:bg-primary hover:text-primary-foreground";
          const body = (
            <>
              <span>
                <span className="block font-medium">{l.label}</span>
                {l.note && <span className="block text-xs opacity-70">{l.note}</span>}
              </span>
              <ArrowUpRight className="size-4 shrink-0" />
            </>
          );
          return (
            <li key={l.label}>
              {external || href.startsWith("http") ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
                  {body}
                </a>
              ) : (
                <Link to={href} className={className}>
                  {body}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-8 text-center text-sm text-muted-foreground">
        <Link
          to={c.secondary.href}
          className="underline decoration-border underline-offset-8 hover:text-foreground"
        >
          {c.secondary.label}
        </Link>
      </p>
      <a
        href={c.instagram.url}
        target="_blank"
        rel="noreferrer"
        className="mt-auto pt-16 text-center text-xs text-muted-foreground hover:text-foreground"
      >
        Instagram {c.instagram.handle}
      </a>
    </main>
  );
}
