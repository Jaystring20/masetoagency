import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, House, LayoutGrid, Megaphone, MessageCircle, Music2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

type Section = "/portfolio" | "/artists" | "/brands";

const navLinks: [string, Section][] = [
  ["Portfolio", "/portfolio"],
  ["Artists", "/artists"],
  ["Brands", "/brands"],
];

const tabs: { label: string; to: "/" | Section; icon: LucideIcon }[] = [
  { label: "Home", to: "/", icon: House },
  { label: "Work", to: "/portfolio", icon: LayoutGrid },
  { label: "Artists", to: "/artists", icon: Music2 },
  { label: "Brands", to: "/brands", icon: Megaphone },
];

/**
 * Shared top bar. Desktop: Maseto. wordmark, Portfolio | Artists | Brands nav
 * (current section highlighted; none on home) and a booking button.
 * Phones: the wordmark only, plus an app-style bottom tab bar with icons.
 */
export function SiteHeader({
  bookHref,
  bookLabel = "Book a free call",
  bookShort = "Book",
}: {
  bookHref: string;
  bookLabel?: string;
  /** Label for the Book tab on phones. */
  bookShort?: string;
}) {
  const path = useLocation({ select: (l) => l.pathname });
  // Highlight only the section you're in; the homepage highlights nothing.
  const active = navLinks.find(([, href]) => path.startsWith(href))?.[1];
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-border bg-background pt-[env(safe-area-inset-top)]">
        <div className="page-width agency-header flex h-14 items-center justify-between gap-4 sm:h-[72px]">
          <Link to="/" className="flex min-w-0 items-center" aria-label="Maseto home">
            <span className="text-2xl font-bold tracking-tight">Maseto.</span>
          </Link>
          <div className="hidden shrink-0 items-center gap-4 md:flex">
            <nav
              aria-label="Main navigation"
              className="flex items-center border border-border p-1 text-sm"
            >
              {navLinks.map(([label, href]) => (
                <Link
                  key={href}
                  to={href}
                  aria-current={href === active ? "page" : undefined}
                  className={
                    href === active
                      ? "bg-primary px-4 py-1.5 text-primary-foreground"
                      : "px-4 py-1.5 text-muted-foreground transition-colors hover:text-foreground"
                  }
                >
                  {label}
                </Link>
              ))}
            </nav>
            <Button
              asChild
              variant="outline"
              className="rounded-none border-primary bg-transparent text-foreground shadow-none hover:bg-primary hover:text-primary-foreground"
            >
              <a href={bookHref}>
                {bookLabel} <ArrowUpRight />
              </a>
            </Button>
          </div>
        </div>
      </header>

      {/* Phones only: app-style tab bar. Body padding for it lives in styles.css. */}
      <nav
        aria-label="App navigation"
        className="mobile-tabbar fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        <ul className="grid grid-cols-5">
          {tabs.map(({ label, to, icon: Icon }) => {
            const current = to === "/" ? path === "/" : path.startsWith(to);
            return (
              <li key={to}>
                <Link
                  to={to}
                  aria-current={current ? "page" : undefined}
                  className={`flex min-h-16 flex-col items-center justify-center gap-1 text-[11px] transition-colors ${
                    current ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  <span
                    className={`inline-flex size-8 items-center justify-center ${current ? "bg-secondary" : ""}`}
                  >
                    <Icon
                      className="size-5"
                      strokeWidth={current ? 2.25 : 1.75}
                      aria-hidden="true"
                    />
                  </span>
                  {label}
                </Link>
              </li>
            );
          })}
          <li>
            <a
              href={bookHref}
              className="flex min-h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium text-foreground"
            >
              <span className="inline-flex size-8 items-center justify-center bg-primary text-primary-foreground">
                <MessageCircle className="size-4" aria-hidden="true" />
              </span>
              {bookShort}
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}
