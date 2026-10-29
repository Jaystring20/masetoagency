import { describe, expect, it } from "vitest";
import { buildSessionFocus, sessionFocusSchema } from "@/lib/session-focus";
import { buildTalentWhatsAppUrl } from "@/lib/talent-whatsapp";

describe("session focus", () => {
  it("picks the challenge blocking the most chosen goals", () => {
    const f = buildSessionFocus({ type: "Other", goals: ["bookings", "fulltime"], challenges: ["online", "luck"] });
    expect(f.priority.label).toBe("Bookings come by luck");
  });
  it("allows at most 3 goals", () => {
    expect(sessionFocusSchema.safeParse({ goals: ["a", "b", "c", "d"], challenges: ["plan"] }).success).toBe(false);
  });
  it("talent type changes what to bring", () => {
    const m = buildSessionFocus({ type: "Musician", goals: ["release"], challenges: ["plan"] });
    const a = buildSessionFocus({ type: "Actor / model", goals: ["release"], challenges: ["plan"] });
    expect(m.bring[0]).not.toBe(a.bring[0]);
  });
  it("adds the focus block to the WhatsApp message", () => {
    const url = buildTalentWhatsAppUrl({ name: "A", type: "Musician", links: "", need: "x" }, "Top priority: No clear plan");
    expect(decodeURIComponent(url)).toContain("Session focus\nTop priority: No clear plan");
  });
});
