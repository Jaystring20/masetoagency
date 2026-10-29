import { describe, expect, it } from "vitest";
import { approvedPhoto, approvedQuote, canPublishStory, talentCaseStudies, type TalentCaseStudy } from "@/lib/talent-case-studies";

const realStory: TalentCaseStudy = {
  ...talentCaseStudies[0],
  id: "real",
  name: "Test artist",
  discipline: "Musician",
  demo: false,
  storyPermission: true,
  outcomesVerified: true,
  period: "8 weeks",
  challenge: "Release planning",
  work: "Release calendar",
  outcomes: [],
  photo: { src: "/approved-photo.jpg", alt: "Test artist", permission: false },
  quote: { text: "My approved quote", attribution: "Test artist", permission: false },
};

describe("talent proof permissions", () => {
  it("requires story permission for real stories", () => {
    expect(canPublishStory({ ...realStory, storyPermission: false })).toBe(false);
    expect(canPublishStory(realStory)).toBe(true);
  });
  it("requires verified outcomes for real stories", () => {
    expect(canPublishStory({ ...realStory, outcomesVerified: false })).toBe(false);
  });
  it("withholds a photo without photo permission", () => {
    expect(approvedPhoto(realStory)).toBeNull();
    expect(approvedPhoto({ ...realStory, photo: { src: "/approved-photo.jpg", alt: "Test artist", permission: true } })?.src).toBe("/approved-photo.jpg");
  });
  it("withholds a quote without quote permission independently of photo permission", () => {
    expect(approvedQuote(realStory)).toBeNull();
    const story = { ...realStory, quote: { text: "My approved quote", attribution: "Test artist", permission: true } };
    expect(approvedQuote(story)?.text).toBe("My approved quote");
    expect(approvedPhoto(story)).toBeNull();
  });
  it("withholds all media if the real story is not approved", () => {
    const story = { ...realStory, storyPermission: false, photo: { src: "/photo.jpg", alt: "Artist", permission: true }, quote: { text: "Quote", attribution: "Artist", permission: true } };
    expect(approvedPhoto(story)).toBeNull();
    expect(approvedQuote(story)).toBeNull();
  });
});