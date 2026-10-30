import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import mark from "@/assets/maseto-logo.svg";
import { linksCopy as c } from "@/content/links";
import { buildWhatsAppUrl } from "@/lib/talent-whatsapp";

export const Route = createFileRoute("/links")({
  head: () => ({
    meta: [
      { title: c.title },
      { name: "description", content: c.description },
      { property: "og:title", content: c.title },
      { property: "og:description", content: c.description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://masetoagency.lovable.app/links" }],
  }),
  component: LinksPage,
});

function LinksPage() {
  const consult = buildWhatsAppUrl("Hi Maseto, I'd like to book a one-on-one Strategic Consultation.");
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 py-16">
      <div className="text-center">
        <img src={mark} alt="" className="mx-auto h-14 w-14" />
        <h1 className="display mt-6 text-5xl">{c.name}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{c.bio}</p>
      </div>
      <ul className="mt-12 space-y-3">
        {c.links.filter((l) => l.href).map((l) => {
          const external = l.href === "whatsapp";
          return (
            <li key={l.label}>
              <a href={external ? consult : l.href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="flex items-center justify-between gap-4 border border-border px-5 py-4 transition-colors hover:bg-primary hover:text-primary-foreground">
                <span><span className="block font-medium">{l.label}</span>{l.note && <span className="block text-xs opacity-70">{l.note}</span>}</span>
                <ArrowUpRight className="size-4 shrink-0" />
              </a>
            </li>
          );
        })}
      </ul>
      <a href="https://instagram.com/mrmaseto" target="_blank" rel="noreferrer" className="mt-auto pt-16 text-center text-xs text-muted-foreground hover:text-foreground">Instagram @mrmaseto</a>
    </main>
  );
}
