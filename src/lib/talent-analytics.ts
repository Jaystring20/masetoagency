export const talentEvents = [
  "talent_page_view",
  "talent_booking_submitted",
  "talent_whatsapp_continue",
] as const;
export type TalentEvent = (typeof talentEvents)[number];

export const talentSources = ["instagram", "tiktok", "x", "whatsapp", "other", "direct"] as const;
export type TalentSource = (typeof talentSources)[number];

/** Maps a raw ?from= value to a fixed allowlist so no free text reaches analytics. */
export function normalizeSource(raw: string | null | undefined): TalentSource {
  if (!raw) return "direct";
  const v = raw.trim().toLowerCase();
  if (v === "ig") return "instagram";
  if (v === "twitter") return "x";
  return (talentSources as readonly string[]).includes(v) ? (v as TalentSource) : "other";
}

/** No form data, URL parameters, referrer, IP enrichment, or persistent identity. */
export function createTalentTracker(send: (payload: object) => void, identity: () => string) {
  let consent = false;
  let anonymousId: string | undefined;
  let source: TalentSource = "direct";
  const sent = new Set<TalentEvent>();
  return {
    setSource(raw: string | null | undefined) {
      source = normalizeSource(raw);
    },
    setConsent(allowed: boolean) {
      consent = allowed;
      if (!allowed) {
        anonymousId = undefined;
        sent.clear();
      }
    },
    track(event: TalentEvent) {
      if (!consent || !talentEvents.includes(event) || sent.has(event)) return;
      try {
        anonymousId ??= identity();
        sent.add(event);
        send({
          event,
          properties: {
            distinct_id: anonymousId,
            page: "/artists",
            source,
            $ip: null,
            $geoip_disable: true,
            $process_person_profile: false,
          },
        });
      } catch {
        /* Analytics must never interrupt planning or booking. */
      }
    },
  };
}

export function privacySignalBlocksTracking(signal: {
  doNotTrack?: string | null;
  globalPrivacyControl?: boolean;
}) {
  return (
    signal.doNotTrack === "1" || signal.doNotTrack === "yes" || signal.globalPrivacyControl === true
  );
}

export const talentTracker = createTalentTracker(
  (payload) => {
    const token = import.meta.env["VITE_POSTHOG_API_KEY"];
    if (!token) return;
    const region = import.meta.env["VITE_POSTHOG_REGION"] || "eu";
    const host = region === "us" ? "https://us.i.posthog.com" : "https://eu.i.posthog.com";
    void fetch(`${host}/capture/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ api_key: token, ...payload }),
      credentials: "omit",
      referrerPolicy: "no-referrer",
      keepalive: true,
    }).catch(() => {
      /* Blockers and network errors do not affect the form. */
    });
  },
  () => crypto.randomUUID(),
);
