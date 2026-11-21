import { Link, useLocation } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Menu as MenuIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks: [string, "/portfolio" | "/artists" | "/brands"][] = [
  ["Portfolio", "/portfolio"],
  ["Artists", "/artists"],
  ["Brands", "/brands"],
];

/** Shared top bar: Maseto. wordmark, Portfolio | Artists | Brands nav (current section highlighted; none on home), and a booking button. */
export function SiteHeader({
  bookHref,
  bookLabel = "Book a free call",
}: {
  bookHref: string;
  bookLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const path = useLocation({ select: (l) => l.pathname });
  // Highlight only the section you're in; the homepage highlights nothing.
  const active = navLinks.find(([, href]) => path.startsWith(href))?.[1];
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background">
      <div className="page-width agency-header grid h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:flex sm:h-[72px] sm:justify-between sm:gap-4">
        <Link to="/" className="flex min-w-0 items-center" aria-label="Maseto home">
          <span className="text-2xl font-bold tracking-tight">Maseto.</span>
        </Link>
        <div className="flex shrink-0 items-center gap-4">
          <nav
            aria-label="Main navigation"
            className="hidden items-center border border-border p-1 text-sm md:flex"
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
            className="nav-session inline-flex rounded-none border-primary bg-transparent text-foreground shadow-none hover:bg-primary hover:text-primary-foreground"
          >
            <a href={bookHref}>
              {bookLabel} <ArrowUpRight />
            </a>
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="-mr-2 inline-flex min-h-11 min-w-11 items-center justify-center gap-2 px-2 text-sm text-foreground md:hidden"
          >
            {open ? <X className="size-4" /> : <MenuIcon className="size-4" />}
            <span className="max-[359px]:hidden">{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" className="border-t border-border bg-background md:hidden">
          <nav aria-label="Mobile navigation" className="page-width flex flex-col py-1">
            {navLinks.map(([label, href]) => (
              <Link
                key={href}
                to={href}
                onClick={() => setOpen(false)}
                className={`border-b border-border py-4 text-base ${href === active ? "font-semibold text-foreground" : "text-muted-foreground"}`}
              >
                {label}
              </Link>
            ))}
            <a
              href={bookHref}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between py-4 text-base font-medium text-primary"
            >
              {bookLabel} <ArrowUpRight className="size-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
