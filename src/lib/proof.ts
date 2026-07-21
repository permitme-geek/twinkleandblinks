// Social proof content. IMPORTANT: only add REAL, permission-cleared testimonials
// and case studies here. These render on the live site as genuine client proof —
// never populate with invented content.

export type Testimonial = {
  quote: string;
  name: string;
  role: string; // e.g. "Head of Compliance"
  company: string; // may be a sector descriptor if the client prefers anonymity, e.g. "A Lagos fintech"
};

export type CaseStudy = {
  slug: string;
  client: string; // real name or anonymised descriptor with client permission
  sector: string;
  challenge: string;
  approach: string;
  outcome: string;
  metric?: string; // headline result, e.g. "6-week remediation"
};

// TODO: replace with real, permission-cleared testimonials.
export const TESTIMONIALS: Testimonial[] = [];

// TODO: replace with real, permission-cleared case studies.
export const CASE_STUDIES: CaseStudy[] = [];
