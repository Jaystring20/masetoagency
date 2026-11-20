import { describe, expect, it, vi } from "vitest";
import {
  createTalentTracker,
  normalizeSource,
  privacySignalBlocksTracking,
} from "../lib/talent-analytics";

describe("private talent counts", () => {
  it("sends nothing before consent or after withdrawal", () => {
    const send = vi.fn();
    const tracker = createTalentTracker(send, () => "anonymous");
    tracker.track("talent_whatsapp_continue");
    expect(send).not.toHaveBeenCalled();
    tracker.setConsent(true);
    tracker.track("talent_page_view");
    expect(send).toHaveBeenCalledTimes(1);
    tracker.setConsent(false);
    tracker.track("talent_booking_submitted");
    expect(send).toHaveBeenCalledTimes(1);
  });
  it("counts each funnel step once and transmits only allowlisted anonymous fields", () => {
    const send = vi.fn();
    const tracker = createTalentTracker(send, () => "anonymous");
    tracker.setConsent(true);
    for (const event of [
      "talent_page_view",
      "talent_booking_submitted",
      "talent_whatsapp_continue",
    ] as const) {
      tracker.track(event);
      tracker.track(event);
    }
    expect(send.mock.calls.map(([payload]) => payload)).toEqual(
      ["talent_page_view", "talent_booking_submitted", "talent_whatsapp_continue"].map((event) => ({
        event,
        properties: {
          distinct_id: "anonymous",
          page: "/artists",
          source: "direct",
          $ip: null,
          $geoip_disable: true,
          $process_person_profile: false,
        },
      })),
    );
  });
  it("respects Do Not Track and Global Privacy Control", () => {
    expect(privacySignalBlocksTracking({ doNotTrack: "1" })).toBe(true);
    expect(privacySignalBlocksTracking({ globalPrivacyControl: true })).toBe(true);
    expect(privacySignalBlocksTracking({ doNotTrack: "0" })).toBe(false);
  });
  it("keeps booking usable when analytics fails", () => {
    const tracker = createTalentTracker(
      () => {
        throw new Error("offline");
      },
      () => "anonymous",
    );
    tracker.setConsent(true);
    expect(() => tracker.track("talent_booking_submitted")).not.toThrow();
  });
  it("records the social post source only from a fixed list", () => {
    expect(normalizeSource("Instagram")).toBe("instagram");
    expect(normalizeSource("ig")).toBe("instagram");
    expect(normalizeSource("twitter")).toBe("x");
    expect(normalizeSource("my-name@email.com")).toBe("other");
    expect(normalizeSource(null)).toBe("direct");
  });
});
