import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { privacySignalBlocksTracking, talentTracker } from "@/lib/talent-analytics";

const preferenceKey = "maseto-talent-analytics-consent";

export function TalentAnalyticsConsent() {
  const [choice, setChoice] = useState<string | null>(null);
  const [blocked, setBlocked] = useState(false);
  useEffect(() => {
    const protectedBrowser = privacySignalBlocksTracking(
      navigator as Navigator & { globalPrivacyControl?: boolean },
    );
    setBlocked(protectedBrowser);
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(preferenceKey);
    } catch {
      /* Consent remains optional if storage is unavailable. */
    }
    setChoice(saved === "allowed" || saved === "declined" ? saved : null);
    talentTracker.setConsent(!protectedBrowser && saved === "allowed");
    talentTracker.track("talent_page_view");
    return () => talentTracker.setConsent(false);
  }, []);
  const choose = (allowed: boolean) => {
    const next = allowed ? "allowed" : "declined";
    setChoice(next);
    try {
      localStorage.setItem(preferenceKey, next);
    } catch {
      /* Remember only for this page when storage is blocked. */
    }
    talentTracker.setConsent(allowed && !blocked);
    talentTracker.track("talent_page_view");
  };
  return (
    <aside aria-label="Analytics privacy" className="border-b border-border">
      <div className="page-width flex items-center justify-between gap-3 py-2 text-xs text-muted-foreground sm:flex-wrap sm:py-4">
        <p className="max-w-2xl leading-snug">
          {blocked ? (
            "Your browser privacy preference is respected. Optional analytics are off."
          ) : choice ? (
            `Optional analytics ${choice === "allowed" ? "on" : "off"}.`
          ) : (
            <>
              {/* Phones: one short line so the bar stays slim. */}
              <span className="sm:hidden">
                Allow anonymous booking counts? No tracking cookies.
              </span>
              <span className="hidden sm:inline">
                Allow anonymous booking counts? No tracking cookies, recordings or personal answers.
                Only your privacy choice is saved on this device.
              </span>
            </>
          )}
        </p>
        {!blocked &&
          (choice ? (
            <Button
              variant="ghost"
              size="sm"
              className="shrink-0"
              onClick={() => {
                choose(false);
                setChoice(null);
              }}
            >
              Privacy choices
            </Button>
          ) : (
            <div className="flex shrink-0 gap-2">
              <Button
                size="sm"
                variant="outline"
                className="h-9 px-3"
                onClick={() => choose(false)}
              >
                No<span className="hidden sm:inline">&nbsp;thanks</span>
              </Button>
              <Button size="sm" className="h-9 px-3" onClick={() => choose(true)}>
                Allow<span className="hidden sm:inline">&nbsp;counts</span>
              </Button>
            </div>
          ))}
      </div>
    </aside>
  );
}
