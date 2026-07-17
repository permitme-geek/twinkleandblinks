export const SITE_URL = "https://twinkleandblinks.com";
export const SITE_NAME = "Twinkle and Blink Services";

export const CALENDLY_URL =
  process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/lawal-bakare/30min";

export const SITE_DESCRIPTION =
  "Lagos-based compliance consulting firm helping SMEs and government contractors across Nigeria with CAC, BPP, NSITF, PENCOM, ITF, SCUML, FIRS, and CBN compliance, plus data governance and AML/CFT advisory. Practitioner-led, Europe-anchored.";

export const GOOGLE_MAPS_URL = "https://www.google.com/maps?cid=12283994993528613944";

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
