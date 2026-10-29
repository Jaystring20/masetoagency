import { z } from "zod";
import type { talentTypes } from "./talent-whatsapp";

type TalentType = (typeof talentTypes)[number];

// Editable copy: rewrite guidance freely; ids link goals and challenges.
export const goals = [
  { id: "audience", label: "Grow my audience" },
  { id: "bookings", label: "Land paid bookings" },
  { id: "release", label: "Release my work properly" },
  { id: "brands", label: "Get brand deals" },
  { id: "team", label: "Build a team around me" },
  { id: "fulltime", label: "Go full-time" },
] as const;

export type GoalId = (typeof goals)[number]["id"];

export const challenges = [
  { id: "plan", label: "No clear plan", blocks: ["audience", "release", "fulltime", "team"], focus: "A 90-day plan", guidance: "We map your next 90 days into clear, weekly moves you can actually keep." },
  { id: "income", label: "Inconsistent income", blocks: ["bookings", "brands", "fulltime"], focus: "Steady income streams", guidance: "We line up the income streams that fit you and what each one needs to work." },
  { id: "team", label: "No manager or team", blocks: ["team", "bookings", "fulltime"], focus: "The right people", guidance: "We decide who you need first, what they should handle and what it should cost." },
  { id: "luck", label: "Bookings come by luck", blocks: ["bookings", "fulltime"], focus: "A booking pipeline", guidance: "We build a simple way to reach promoters and event owners instead of waiting." },
  { id: "online", label: "Weak online presence", blocks: ["audience", "brands", "release"], focus: "Your online presence", guidance: "We fix what people see first, so fans, brands and bookers take you seriously." },
  { id: "deals", label: "Unfair deals or contracts", blocks: ["bookings", "brands", "team"], focus: "Protecting your deals", guidance: "We go through what to accept, what to push back on and what to never sign." },
  { id: "time", label: "No time to create", blocks: ["release", "audience", "fulltime"], focus: "Protecting creative time", guidance: "We hand off or drop the tasks eating your time so the work comes first." },
  { id: "pricing", label: "Unsure of my pricing", blocks: ["bookings", "brands"], focus: "Your rate card", guidance: "We set prices you can say with confidence, based on where you are now." },
] as const satisfies ReadonlyArray<{ id: string; label: string; blocks: readonly GoalId[]; focus: string; guidance: string }>;

export type ChallengeId = (typeof challenges)[number]["id"];

// Small nudges so the most relevant advice for each talent type ranks higher.
const typeBoost: Partial<Record<TalentType, Partial<Record<ChallengeId, number>>>> = {
  Musician: { plan: 0.5, deals: 0.5 },
  "Comedian / skit maker": { luck: 0.5, online: 0.5 },
  "Content creator / influencer": { pricing: 0.5, online: 0.5 },
  "Actor / model": { team: 0.5, luck: 0.5 },
};

const typeBring: Partial<Record<TalentType, string>> = {
  Musician: "Your latest release links and streaming numbers",
  "Comedian / skit maker": "Your three best-performing skits",
  "Content creator / influencer": "Your audience insights and any past brand work",
  "Actor / model": "Your portfolio or showreel",
};

const challengeBring: Partial<Record<ChallengeId, string>> = {
  deals: "Any contracts or offers you've received",
  pricing: "What you've charged before",
  income: "A rough view of what you earned in the last 3 months",
};

export const sessionFocusSchema = z.object({
  goals: z.array(z.string()).min(1, "Pick at least one goal").max(3, "Pick up to 3 goals"),
  challenges: z.array(z.string()).min(1, "Pick at least one challenge"),
  note: z.string().trim().max(500).optional().default(""),
});

export type SessionFocus = {
  priority: { label: string; guidance: string };
  focusAreas: { title: string; detail: string }[];
  bring: string[];
  note: string;
};

export function buildSessionFocus(input: { type: TalentType; goals: string[]; challenges: string[]; note?: string }): SessionFocus {
  const data = sessionFocusSchema.parse(input);
  const picked = new Set(data.goals);
  const boost = typeBoost[input.type] ?? {};
  const ranked = challenges
    .filter((c) => data.challenges.includes(c.id))
    .map((c, i) => ({ c, i, score: c.blocks.filter((g) => picked.has(g)).length + (boost[c.id] ?? 0) }))
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .map((r) => r.c);
  const top = ranked[0];
  const bring = [typeBring[input.type] ?? "Links to your best work", ...ranked.map((c) => challengeBring[c.id]).filter((x): x is string => !!x)].slice(0, 3);
  return {
    priority: { label: top?.label ?? "Your next move", guidance: top?.guidance ?? "We pick the one move that matters most right now." },
    focusAreas: ranked.slice(0, 3).map((c) => ({ title: c.focus, detail: c.guidance })),
    bring,
    note: data.note,
  };
}

export function focusToText(f: SessionFocus) {
  return [
    `Top priority: ${f.priority.label}`,
    `Focus: ${f.focusAreas.map((a) => a.title).join("; ")}`,
    f.note ? `In my words: ${f.note}` : null,
  ].filter(Boolean).join("\n");
}
