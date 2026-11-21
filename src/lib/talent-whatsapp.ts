export const WHATSAPP_NUMBER = "2347089830213";

export const talentTypes = [
  "Musician",
  "Comedian / skit maker",
  "Content creator / influencer",
  "Actor / model",
  "Other",
] as const;

export type TalentType = (typeof talentTypes)[number];

export type TalentEnquiry = {
  name: string;
  type: TalentType;
  links: string;
  release: string;
  budget: string;
  need: string;
};

/** What the builder accepts: optional fields may be left out. */
export type TalentEnquiryInput = Pick<TalentEnquiry, "name" | "type" | "need"> &
  Partial<Pick<TalentEnquiry, "links" | "release" | "budget">>;

type ParseResult =
  { success: true; data: TalentEnquiry } | { success: false; error: { message: string } };

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

/** Validates an artist enquiry (form fields as strings). Small on purpose: no schema library. */
function safeParse(input: Partial<Record<keyof TalentEnquiry, unknown>>): ParseResult {
  const data = {
    name: text(input.name),
    type: text(input.type) as TalentType,
    links: text(input.links),
    release: text(input.release),
    budget: text(input.budget),
    need: text(input.need),
  };
  const fail = (message: string): ParseResult => ({ success: false, error: { message } });
  if (!data.name || data.name.length > 100) return fail("Tell us your name or stage name");
  if (!talentTypes.includes(data.type)) return fail("Tell us what you do");
  if (!data.need || data.need.length > 1000) return fail("Tell us what you need help with");
  if (data.links.length > 300 || data.release.length > 100 || data.budget.length > 100)
    return fail("Please shorten your answers");
  return { success: true, data };
}

export const talentSchema = {
  safeParse,
  parse(input: Partial<Record<keyof TalentEnquiry, unknown>>): TalentEnquiry {
    const result = safeParse(input);
    if (!result.success) throw new Error(result.error.message);
    return result.data;
  },
};

export function buildTalentWhatsAppUrl(data: TalentEnquiryInput) {
  const lines = [
    "Hi Maseto, I'd like to book a free call.",
    `Name: ${data.name}`,
    `I am: ${data.type}`,
    data.links ? `Links: ${data.links}` : null,
    data.release ? `Release: ${data.release}` : null,
    data.budget ? `Budget: ${data.budget}` : null,
    `What I need: ${data.need}`,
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
