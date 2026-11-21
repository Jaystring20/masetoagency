import { describe, expect, it } from "vitest";
import { buildTalentWhatsAppUrl, talentSchema } from "@/lib/talent-whatsapp";

describe("talent WhatsApp enquiry", () => {
  it("sends to Maseto's number with the encoded details", () => {
    const url = buildTalentWhatsAppUrl({
      name: "Ada & Co",
      type: "Musician",
      links: "",
      need: "A release",
    });
    expect(url.startsWith("https://wa.me/2347089830213?text=")).toBe(true);
    const text = decodeURIComponent(url.split("?text=")[1] ?? "");
    expect(text).toContain("Name: Ada & Co");
    expect(text).toContain("What I need: A release");
  });

  it("opens with the free call and includes release date and budget when given", () => {
    const parsed = talentSchema.parse({
      name: "Ada",
      type: "Musician",
      release: "12 December",
      budget: "₦500,000",
      need: "A release",
    });
    const text = decodeURIComponent(buildTalentWhatsAppUrl(parsed).split("?text=")[1] ?? "");
    expect(text.split("\n")[0]).toBe("Hi Maseto, I'd like to book a free call.");
    expect(text).toContain("Release: 12 December");
    expect(text).toContain("Budget: ₦500,000");
    expect(text).not.toContain("Links:");
  });

  it("rejects an unknown talent type or a missing need", () => {
    expect(talentSchema.safeParse({ name: "Ada", type: "", need: "x" }).success).toBe(false);
    expect(talentSchema.safeParse({ name: "Ada", type: "Musician", need: " " }).success).toBe(
      false,
    );
    expect(talentSchema.safeParse({ name: "Ada", type: "Musician", need: "x" }).success).toBe(true);
  });

  it("rejects an empty name", () => {
    expect(talentSchema.safeParse({ name: " ", type: "Musician", need: "x" }).success).toBe(false);
  });
});

import { buildWhatsAppUrl } from "@/lib/talent-whatsapp";
describe("brand enquiry WhatsApp link", () => {
  it("goes to +234 708 983 0213 with the brand intro and skips empty fields", () => {
    const url = buildWhatsAppUrl("Hi Maseto, I'm enquiring about Brand Services for my business.", [
      ["Name", "Acme"],
      ["Links", ""],
    ]);
    expect(url.startsWith("https://wa.me/2347089830213?text=")).toBe(true);
    const text = decodeURIComponent(url.split("text=")[1] ?? "");
    expect(text).toBe("Hi Maseto, I'm enquiring about Brand Services for my business.\nName: Acme");
  });
});
