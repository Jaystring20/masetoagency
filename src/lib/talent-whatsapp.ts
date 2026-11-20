import { z } from "zod";

export const WHATSAPP_NUMBER = "2347089830213";

export const talentTypes = [
  "Musician",
  "Comedian / skit maker",
  "Content creator / influencer",
  "Actor / model",
  "Other",
] as const;

export const talentSchema = z.object({
  name: z.string().trim().min(1, "Tell us your name or stage name").max(100),
  type: z.enum(talentTypes),
  links: z.string().trim().max(300).optional().default(""),
  release: z.string().trim().max(100).optional().default(""),
  budget: z.string().trim().max(100).optional().default(""),
  need: z.string().trim().min(1, "Tell us what you need help with").max(1000),
});

export type TalentEnquiry = z.infer<typeof talentSchema>;

export function buildTalentWhatsAppUrl(data: z.input<typeof talentSchema>, focusText?: string) {
  const lines = [
    "Hi Maseto, I'd like to book a free call.",
    `Name: ${data.name}`,
    `I am: ${data.type}`,
    data.links ? `Links: ${data.links}` : null,
    data.release ? `Release: ${data.release}` : null,
    data.budget ? `Budget: ${data.budget}` : null,
    `What I need: ${data.need}`,
    focusText ? `\nSession focus\n${focusText}` : null,
  ].filter(Boolean);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

/** Generic page-specific WhatsApp link: an intro line plus labelled fields; empty fields are skipped. */
export function buildWhatsAppUrl(
  intro: string,
  fields: [string, FormDataEntryValue | string | null | undefined][] = [],
) {
  const lines = [
    intro,
    ...fields.map(([k, v]) => (typeof v === "string" && v.trim() ? `${k}: ${v.trim()}` : null)),
  ].filter(Boolean);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}
