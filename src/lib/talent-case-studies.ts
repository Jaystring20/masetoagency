export type TalentCaseStudy = {
  id: string;
  name: string;
  discipline: string;
  demo: boolean;
  storyPermission: boolean;
  outcomesVerified: boolean;
  period: string;
  challenge: string;
  work: string;
  outcomes: { label: string; before: string; after: string; source: string }[];
  photo: { src: string; alt: string; permission: boolean } | null;
  quote: { text: string; attribution: string; permission: boolean } | null;
};

export function canPublishStory(story: TalentCaseStudy) {
  return story.demo || (story.storyPermission && story.outcomesVerified);
}

export function approvedPhoto(story: TalentCaseStudy) {
  return canPublishStory(story) && story.photo?.permission ? story.photo : null;
}

export function approvedQuote(story: TalentCaseStudy) {
  return canPublishStory(story) && story.quote?.permission ? story.quote : null;
}

export const talentCaseStudies: TalentCaseStudy[] = [{
  id: "demo-ayo",
  name: "Ayo — demo artist",
  discipline: "Independent Afropop musician",
  demo: true,
  storyPermission: false,
  outcomesVerified: false,
  period: "Illustrative 8-week release campaign",
  challenge: "Ayo had a finished single, but no release schedule, no booking pitch and no way to track which posts brought listeners.",
  work: "A release calendar, six performance clips, a booking pitch and weekly checks on streaming and enquiry numbers.",
  outcomes: [
    { label: "Streams per 28 days", before: "2,000", after: "8,000", source: "For a real story: dated streaming dashboard exports." },
    { label: "Paid bookings per 8 weeks", before: "0", after: "3", source: "For a real story: booking agreements and payment records." },
    { label: "Qualified booking enquiries per 8 weeks", before: "2", after: "9", source: "For a real story: dated enquiry records, with private details removed." },
  ],
  photo: null,
  quote: null,
}];