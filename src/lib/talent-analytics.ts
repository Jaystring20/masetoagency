export const talentEvents = ["talent_page_view", "talent_planning_started", "talent_booking_submitted", "talent_whatsapp_continue"] as const;
export type TalentEvent = (typeof talentEvents)[number];

/** No form data, URL parameters, referrer, IP enrichment, or persistent identity. */
export function createTalentTracker(send: (payload: object) => void, identity: () => string) {
  let consent = false;
  let anonymousId: string | undefined;
  const sent = new Set<TalentEvent>();
  return {
    setConsent(allowed: boolean) {
      consent = allowed;
      if (!allowed) { anonymousId = undefined; sent.clear(); }
    },
    track(event: TalentEvent) {
      if (!consent || !talentEvents.includes(event) || sent.has(event)) return;
      try {
        anonymousId ??= identity();
        sent.add(event);
        send({ event, properties: { distinct_id: anonymousId, page: "/talent", $ip: null, $geoip_disable: true, $process_person_profile: false } });
      } catch { /* Analytics must never interrupt planning or booking. */ }
    },
  };
}

export function privacySignalBlocksTracking(signal: { doNotTrack?: string | null; globalPrivacyControl?: boolean }) {
  return signal.doNotTrack === "1" || signal.doNotTrack === "yes" || signal.globalPrivacyControl === true;
}

export const talentTracker = createTalentTracker((payload) => {
  const token = import.meta.env['VITE_LOVABLE_CONNECTOR_POSTHOG_API_KEY'];
  if (!token) return;
  const region = import.meta.env['VITE_LOVABLE_CONNECTOR_POSTHOG_REGION'] || "eu";
  const host = region === "us" ? "https://us.i.posthog.com" : "https://eu.i.posthog.com";
  void fetch(`${host}/capture/`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ api_key: token, ...payload }),
    credentials: "omit", referrerPolicy: "no-referrer", keepalive: true,
  }).catch(() => { /* Blockers and network errors do not affect the form. */ });
}, () => crypto.randomUUID());