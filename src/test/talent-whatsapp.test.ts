import { describe, expect, it } from "vitest";
import { buildTalentWhatsAppUrl, talentSchema } from "@/lib/talent-whatsapp";

describe("talent WhatsApp enquiry", () => {
  it("sends to Maseto's number with the encoded details", () => {
    const url = buildTalentWhatsAppUrl({ name: "Ada & Co", type: "Musician", links: "", need: "A release" });
    expect(url.startsWith("https://wa.me/2347089830213?text=")).toBe(true);
    const text = decodeURIComponent(url.split("?text=")[1] ?? "");
    expect(text).toContain("Name: Ada & Co");
    expect(text).toContain("What I need: A release");
  });

  it("rejects an empty name", () => {
    expect(talentSchema.safeParse({ name: " ", type: "Musician", need: "x" }).success).toBe(false);
  });
});

import { buildWhatsAppUrl } from "@/lib/talent-whatsapp";
describe("brand enquiry WhatsApp link", () => {
  it("goes to +234 708 983 0213 with the brand intro and skips empty fields", () => {
    const url = buildWhatsAppUrl("Hi Maseto, I'm enquiring about Brand Services for my business.", [["Name", "Acme"], ["Links", ""]]);
    expect(url.startsWith("https://wa.me/2347089830213?text=")).toBe(true);
    const text = decodeURIComponent(url.split("text=")[1] ?? "");
    expect(text).toBe("Hi Maseto, I'm enquiring about Brand Services for my business.\nName: Acme");
  });
});
