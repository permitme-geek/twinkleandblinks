export const SITE_URL = "https://twinkleandblinks.com";
export const SITE_NAME = "Twinkle and Blink Services";

export const CALENDLY_URL =
  process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/lawal-bakare/30min";

export const SITE_DESCRIPTION =
  "Lagos-based compliance consulting firm helping SMEs and government contractors across Nigeria with CAC, BPP, NSITF, PENCOM, ITF, SCUML, tax (NRS, formerly FIRS), and CBN compliance, plus data governance and AML/CFT advisory. Practitioner-led, Europe-anchored.";

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-WEY6TR2YG7";

export const GOOGLE_MAPS_URL = "https://www.google.com/maps?cid=12283994993528613944";

// One-click "write a review" link. Best value is the GBP short link
// (https://g.page/r/XXXX/review) from Google Business Profile → "Ask for reviews".
// Falls back to the Maps listing, where the Review button is prominent.
export const GOOGLE_REVIEW_URL =
  process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL || "https://g.page/r/CTgs8_tchHmqEBM/review";

export const ORGANIZATION = {
  name: SITE_NAME,
  legalName: "Twinkle and Blink Services",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  telephone: "+2348063133133",
  email: "info@twinkleandblinks.com",
  address: {
    streetAddress: "4th Floor, Polystar Building, Maruwa Bus Stop, Lekki Phase 1",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  geo: {
    latitude: 6.432173,
    longitude: 3.4654345,
  },
  mapUrl: GOOGLE_MAPS_URL,
};
